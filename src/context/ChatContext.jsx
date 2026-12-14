
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';
import { auth, db } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
  where,
} from 'firebase/firestore';

const ChatContext = createContext(null);

function formatTime(value) {
  if (!value) return '';

  const date = value.toDate
    ? value.toDate()
    : new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function toISOString(value) {
  if (!value) return new Date().toISOString();

  const date = value.toDate
    ? value.toDate()
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }

  return date.toISOString();
}

function getInitials(name) {
  return (name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function getChatName(chat, role) {
  return role === 'tenant'
    ? chat.landlordName || 'Landlord'
    : chat.tenantName || 'Tenant';
}

function createChatObject(id, data, role, messages = []) {
  const name = getChatName(data, role);

  return {
    id,
    tenantId: data.tenantId,
    landlordId: data.landlordId,
    participantIds: data.participantIds || [],
    propertyId: data.propertyId,
    propertyTitle: data.propertyTitle || '',
    property: data.propertyTitle || '',
    propertyLocation: data.propertyLocation || '',
    propertyImage: data.propertyImage || '',
    price: data.propertyPrice || '',
    tenantName: data.tenantName || '',
    landlordName: data.landlordName || '',
    name,
    avatar: getInitials(name),
    group: false,
    lastMessage: data.lastMessage || '',
    time: formatTime(data.lastMessageAt),
    updatedAt: toISOString(data.updatedAt),
    unreadFor: {
      tenant: Boolean(data.unreadForTenant),
      landlord: Boolean(data.unreadForLandlord),
    },
    messages,
  };
}

export function ChatProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [chats, setChats] = useState([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [chatError, setChatError] = useState(null);

  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUserRole, setCurrentUserRole] = useState(null);
  const [currentUserName, setCurrentUserName] = useState('');

  const messageUnsubscribers = useRef({});
  const messageCache = useRef({});

  // -------------------------------------------------------
  // SQLITE LOCAL CACHE
  // -------------------------------------------------------

  const cacheChat = useCallback(async (chat) => {
    if (!database) return;

    const metadata = {
      name: chat.name || '',
      avatar: chat.avatar || '',
      property: chat.property || chat.propertyTitle || '',
      price: chat.price || '',
      propertyTitle: chat.propertyTitle || '',
      propertyId: chat.propertyId || '',
      propertyLocation: chat.propertyLocation || '',
      propertyImage: chat.propertyImage || '',
    };

    await database.runAsync(
      `INSERT OR REPLACE INTO chats (
        id,
        property_id,
        tenant_id,
        landlord_id,
        title,
        last_message,
        time,
        unread_for_tenant,
        unread_for_landlord,
        metadata_json,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      String(chat.id),
      String(chat.propertyId || ''),
      String(chat.tenantId || ''),
      String(chat.landlordId || ''),
      chat.name || '',
      chat.lastMessage || '',
      chat.time || '',
      chat.unreadFor?.tenant ? 1 : 0,
      chat.unreadFor?.landlord ? 1 : 0,
      JSON.stringify(metadata),
      chat.updatedAt || new Date().toISOString()
    );
  }, [database]);

  const cacheMessage = useCallback(async (chatId, message) => {
    if (!database) return;

    await database.runAsync(
      `INSERT OR REPLACE INTO messages (
        id,
        chat_id,
        text,
        sender,
        time,
        created_at,
        read
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      String(message.id),
      String(chatId),
      message.text || '',
      message.sender || '',
      message.time || '',
      message.createdAt || new Date().toISOString(),
      message.read ? 1 : 0
    );
  }, [database]);

  // -------------------------------------------------------
  // AUTHENTICATED USER PROFILE
  // -------------------------------------------------------

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;

      setChats([]);
      setCurrentUserId(null);
      setCurrentUserRole(null);
      setCurrentUserName('');
      setChatsLoading(true);
      setChatError(null);

      Object.values(messageUnsubscribers.current).forEach(
        (stopListening) => stopListening()
      );

      messageUnsubscribers.current = {};
      messageCache.current = {};

      if (!user) {
        setChatsLoading(false);
        return;
      }

      try {
        const profileSnapshot = await getDoc(
          doc(db, 'users', user.uid)
        );

        if (!active) return;

        if (!profileSnapshot.exists()) {
          throw new Error(
            'Your Firebase user profile was not found.'
          );
        }

        const profile = profileSnapshot.data();

        if (!['tenant', 'landlord'].includes(profile.role)) {
          throw new Error(
            'Your account has an invalid user role.'
          );
        }

        setCurrentUserId(user.uid);
        setCurrentUserRole(profile.role);
        setCurrentUserName(
          profile.fullName || user.displayName || 'User'
        );
      } catch (error) {
        console.error('Chat profile loading failed:', error);

        if (active) {
          setChatError(error.message);
          setChatsLoading(false);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // -------------------------------------------------------
  // REAL-TIME CONVERSATION AND MESSAGE LISTENERS
  // -------------------------------------------------------

  useEffect(() => {
    if (
      !databaseReady ||
      !database ||
      !currentUserId ||
      !currentUserRole
    ) {
      return;
    }

    let active = true;

    setChatsLoading(true);
    setChatError(null);

    // Restore this account's cached conversations/messages immediately while Firestore reconnects.
    (async () => {
      try {
        const cachedRows = await database.getAllAsync(
          'SELECT * FROM chats WHERE tenant_id = ? OR landlord_id = ? ORDER BY updated_at DESC',
          currentUserId, currentUserId
        );
        const restored = [];
        for (const row of cachedRows) {
          let metadata = {};
          try { metadata = row.metadata_json ? JSON.parse(row.metadata_json) : {}; } catch { metadata = {}; }
          const messageRows = await database.getAllAsync(
            'SELECT * FROM messages WHERE chat_id = ? ORDER BY created_at ASC', String(row.id)
          );
          const cachedMessages = messageRows.map(message => ({
            id: String(message.id), text: message.text || '', sender: message.sender || '',
            senderId: '', time: message.time || '', createdAt: message.created_at || '', read: Boolean(message.read),
          }));
          messageCache.current[String(row.id)] = cachedMessages;
          const data = {
            tenantId: row.tenant_id, landlordId: row.landlord_id,
            participantIds: [row.tenant_id, row.landlord_id].filter(Boolean),
            propertyId: row.property_id, propertyTitle: metadata.propertyTitle || metadata.property || '',
            propertyLocation: metadata.propertyLocation || '', propertyImage: metadata.propertyImage || '',
            propertyPrice: metadata.price || '', tenantName: currentUserRole === 'tenant' ? currentUserName : (metadata.name || 'Tenant'),
            landlordName: currentUserRole === 'landlord' ? currentUserName : (metadata.name || 'Landlord'),
            lastMessage: row.last_message || '', updatedAt: row.updated_at || '',
            unreadForTenant: Boolean(row.unread_for_tenant), unreadForLandlord: Boolean(row.unread_for_landlord),
          };
          restored.push(createChatObject(String(row.id), data, currentUserRole, cachedMessages));
        }
        if (active && restored.length) setChats(restored);
      } catch (cacheError) { console.warn('Unable to restore cached chats:', cacheError); }
    })();

    const chatsQuery = query(
      collection(db, 'chats'),
      where(
        'participantIds',
        'array-contains',
        currentUserId
      )
    );

    const unsubscribeChats = onSnapshot(
      chatsQuery,
      async (snapshot) => {
        if (!active) return;

        const newChatIds = new Set(
          snapshot.docs.map((item) => item.id)
        );

        // Remove message listeners for chats that are no
        // longer returned by the conversation query.
        Object.keys(messageUnsubscribers.current).forEach(
          (chatId) => {
            if (!newChatIds.has(chatId)) {
              messageUnsubscribers.current[chatId]();
              delete messageUnsubscribers.current[chatId];
              delete messageCache.current[chatId];
            }
          }
        );

        const loadedChats = snapshot.docs.map((item) => {
          const data = item.data();

          return createChatObject(
            item.id,
            data,
            currentUserRole,
            messageCache.current[item.id] || []
          );
        });

        setChats(loadedChats);

        // Cache conversation information in SQLite.
        for (const chat of loadedChats) {
          try {
            await cacheChat(chat);
          } catch (error) {
            console.error('Chat cache failed:', error);
          }
        }

        if (!active) return;

        // Attach one real-time message listener per chat.
        loadedChats.forEach((chat) => {
          if (messageUnsubscribers.current[chat.id]) return;

          const messagesQuery = query(
            collection(
              db,
              'chats',
              chat.id,
              'messages'
            ),
            orderBy('createdAt', 'asc')
          );

          const unsubscribeMessages = onSnapshot(
            messagesQuery,
            async (messageSnapshot) => {
              if (!active) return;

              const messages = messageSnapshot.docs.map(
                (messageDoc) => {
                  const data = messageDoc.data();

                  return {
                    id: messageDoc.id,
                    text: data.text || '',
                    sender: data.senderRole || '',
                    senderId: data.senderId || '',
                    time: formatTime(data.createdAt),
                    createdAt: toISOString(data.createdAt),
                    read: Boolean(data.read),
                  };
                }
              );

              messageCache.current[chat.id] = messages;

              // Update the SQLite message cache.
              for (const message of messages) {
                try {
                  await cacheMessage(chat.id, message);
                } catch (error) {
                  console.error(
                    'Message cache failed:',
                    error
                  );
                }
              }

              if (!active) return;

              setChats((previous) =>
                previous.map((item) =>
                  item.id === chat.id
                    ? { ...item, messages }
                    : item
                )
              );
            },
            (error) => {
              console.error(
                `Message listener failed for chat ${chat.id}:`,
                error.code,
                error.message
              );

              if (active) {
                setChatError(
                  `Unable to load messages (${error.code || 'permission error'}).`
                );
              }
            }
          );

          messageUnsubscribers.current[chat.id] =
            unsubscribeMessages;
        });

        if (active) {
          setChatsLoading(false);
        }
      },
      (error) => {
        console.error(
          'Chat listener failed:',
          error.code,
          error.message
        );

        if (active) {
          setChatError(error.message);
          setChatsLoading(false);
        }
      }
    );

    return () => {
      active = false;
      unsubscribeChats();

      Object.values(messageUnsubscribers.current).forEach(
        (stopListening) => stopListening()
      );

      messageUnsubscribers.current = {};
      messageCache.current = {};
    };
  }, [
    databaseReady,
    database,
    currentUserId,
    currentUserRole,
    cacheChat,
    cacheMessage,
  ]);

  // -------------------------------------------------------
  // START OR REOPEN A PROPERTY CONVERSATION
  // -------------------------------------------------------

  const startConversation = useCallback(
    async (property) => {
      let operation = 'validate signed-in user';
      try {
      if (!auth.currentUser || !currentUserId) {
        throw new Error(
          'Please log in before contacting a landlord.'
        );
      }

      if (currentUserRole !== 'tenant') {
        throw new Error(
          'Only tenants can start a landlord conversation.'
        );
      }

      if (!property?.id) {
        throw new Error('The selected property is invalid.');
      }

      const propertyId = String(property.id);

      operation = `read property ${propertyId}`;
      const propertySnapshot = await getDoc(
        doc(db, 'properties', propertyId)
      );

      if (!propertySnapshot.exists()) {
        throw new Error(
          'This property could not be found.'
        );
      }

      const propertyData = propertySnapshot.data();

      if (propertyData.status !== 'published') {
        throw new Error(
          'This property is not available for enquiries.'
        );
      }

      const landlordId = propertyData.createdBy;

      if (!landlordId || landlordId === currentUserId) {
        throw new Error(
          'You cannot contact yourself as a landlord.'
        );
      }

      // Read only the signed-in tenant's profile.
      operation = `read tenant profile ${currentUserId}`;
      const tenantSnapshot = await getDoc(
        doc(db, 'users', currentUserId)
      );

      if (!tenantSnapshot.exists()) {
        throw new Error(
          'Your user profile could not be found.'
        );
      }

      const tenant = tenantSnapshot.data();

      if (tenant.role !== 'tenant') {
        throw new Error(
          'Your account is not registered as a tenant.'
        );
      }

      // Do not read the landlord's private user document.
      const landlordName =
        propertyData.landlordName ||
        propertyData.landlord ||
        propertyData.ownerName ||
        'Landlord';

      const tenantName =
        tenant.fullName ||
        auth.currentUser.displayName ||
        'Tenant';

      // One conversation per tenant + landlord + property.
      const chatId = [
        'chat',
        encodeURIComponent(currentUserId),
        encodeURIComponent(landlordId),
        encodeURIComponent(propertyId),
      ].join('_');

      const chatRef = doc(db, 'chats', chatId);
      operation = `check conversation ${chatId}`;
      const existingChat = await getDoc(chatRef);

      if (existingChat.exists()) {
        const existingData = existingChat.data();

        if (
          existingData.tenantId !== currentUserId ||
          existingData.landlordId !== landlordId ||
          existingData.propertyId !== propertyId ||
          !existingData.participantIds?.includes(currentUserId)
        ) {
          throw new Error(
            'This conversation could not be verified.'
          );
        }
      } else {
        const propertyTitle =
          propertyData.title ||
          property.title ||
          'Rental Property';

        const newChat = {
          tenantId: currentUserId,
          landlordId,
          propertyId,

          participantIds: [
            currentUserId,
            landlordId,
          ],

          tenantName,
          landlordName,

          propertyTitle,
          propertyLocation:
            propertyData.location ||
            property.location ||
            '',

          propertyImage:
            propertyData.imageUri ||
            propertyData.imageUrl ||
            propertyData.image ||
            property.imageUri ||
            '',

          propertyPrice: String(
            propertyData.price ??
            property.price ??
            ''
          ),

          lastMessage: '',
          lastMessageAt: serverTimestamp(),
          updatedAt: serverTimestamp(),

          unreadForTenant: false,
          unreadForLandlord: false,

          createdAt: serverTimestamp(),
        };

        operation = `create conversation ${chatId}`;
        await setDoc(chatRef, newChat);
      }

      operation = `confirm conversation ${chatId}`;
      const savedChat = await getDoc(chatRef);

      if (savedChat.exists()) {
        const chat = createChatObject(
          chatId,
          savedChat.data(),
          currentUserRole
        );

        await cacheChat(chat);
      }

      return chatId;
      } catch (error) {
        console.error(`Unable to start conversation while attempting to ${operation}:`, error.code || '', error.message || error);
        if (error.code === 'permission-denied' || error.code === 'firestore/permission-denied') {
          throw new Error(`Firebase denied permission while attempting to ${operation}. Check that the property is published, its createdBy field matches the landlord Firebase UID, and your Firestore chat rules allow this tenant to create the conversation.`);
        }
        throw error;
      }
    },
    [
      currentUserId,
      currentUserRole,
      cacheChat,
    ]
  );

  // -------------------------------------------------------
  // SEND MESSAGE
  // -------------------------------------------------------

  const sendMessage = useCallback(
    async (chatId, text) => {
      const trimmed = String(text || '').trim();

      if (!trimmed) return;

      if (!auth.currentUser || !currentUserId) {
        throw new Error(
          'You must be logged in to send messages.'
        );
      }

      if (!['tenant', 'landlord'].includes(currentUserRole)) {
        throw new Error('Your account role could not be verified.');
      }

      const chatRef = doc(
        db,
        'chats',
        String(chatId)
      );

      const chatSnapshot = await getDoc(chatRef);

      if (!chatSnapshot.exists()) {
        throw new Error(
          'Conversation not found or access denied.'
        );
      }

      const chatData = chatSnapshot.data();

      if (
        !chatData.participantIds?.includes(currentUserId) ||
        (
          chatData.tenantId !== currentUserId &&
          chatData.landlordId !== currentUserId
        )
      ) {
        throw new Error(
          'You are not allowed to send messages in this conversation.'
        );
      }

      const messageRef = doc(
        collection(chatRef, 'messages')
      );

      const batch = writeBatch(db);

      batch.set(messageRef, {
        text: trimmed,
        senderId: currentUserId,
        senderRole: currentUserRole,
        createdAt: serverTimestamp(),
        read: false,
      });

      batch.update(chatRef, {
        lastMessage: trimmed,
        lastMessageAt: serverTimestamp(),
        updatedAt: serverTimestamp(),

        unreadForTenant:
          currentUserRole === 'tenant' ? false : true,

        unreadForLandlord:
          currentUserRole === 'landlord' ? false : true,
      });

      await batch.commit();

      // Cache the sent message locally.
      const now = new Date();

      await cacheMessage(String(chatId), {
        id: messageRef.id,
        text: trimmed,
        sender: currentUserRole,
        senderId: currentUserId,
        time: formatTime(now),
        createdAt: now.toISOString(),
        read: false,
      });
    },
    [
      currentUserId,
      currentUserRole,
      cacheMessage,
    ]
  );

  // -------------------------------------------------------
  // MARK CONVERSATION AS READ
  // -------------------------------------------------------

  const markAsRead = useCallback(
    async (chatId) => {
      if (!auth.currentUser || !currentUserId) return;

      const chatRef = doc(
        db,
        'chats',
        String(chatId)
      );

      const chatSnapshot = await getDoc(chatRef);

      if (!chatSnapshot.exists()) return;

      const chatData = chatSnapshot.data();

      if (
        !chatData.participantIds?.includes(currentUserId)
      ) {
        return;
      }

      const unreadField =
        currentUserRole === 'tenant'
          ? 'unreadForTenant'
          : 'unreadForLandlord';

      const messagesSnapshot = await getDocs(
        collection(
          db,
          'chats',
          String(chatId),
          'messages'
        )
      );

      const batch = writeBatch(db);

      batch.update(chatRef, {
        [unreadField]: false,
      });

      messagesSnapshot.docs.forEach((messageDoc) => {
        const message = messageDoc.data();

        if (
          message.senderId !== currentUserId &&
          message.read !== true
        ) {
          batch.update(messageDoc.ref, {
            read: true,
          });
        }
      });

      await batch.commit();

      // Update SQLite unread state.
      if (database) {
        const unreadColumn =
          currentUserRole === 'tenant'
            ? 'unread_for_tenant'
            : 'unread_for_landlord';

        await database.runAsync(
          `UPDATE chats
           SET ${unreadColumn} = 0
           WHERE id = ?`,
          String(chatId)
        );

        await database.runAsync(
          `UPDATE messages
           SET read = 1
           WHERE chat_id = ?
           AND sender != ?`,
          String(chatId),
          currentUserRole
        );
      }
    },
    [
      currentUserId,
      currentUserRole,
      database,
    ]
  );

  // -------------------------------------------------------
  // CLEAN UP MESSAGE LISTENERS
  // -------------------------------------------------------

  useEffect(() => {
    return () => {
      Object.values(messageUnsubscribers.current).forEach(
        (stopListening) => stopListening()
      );

      messageUnsubscribers.current = {};
      messageCache.current = {};
    };
  }, []);

  const refreshChats = useCallback(() => {
    // Firestore onSnapshot keeps this list updated automatically.
    return Promise.resolve();
  }, []);

  return (
    <ChatContext.Provider
      value={{
        chats,
        chatsLoading,
        chatError,

        currentUserId,
        currentUserRole,
        currentUserName,

        startConversation,
        sendMessage,
        markAsRead,
        refreshChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChats() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error(
      'useChats must be used inside ChatProvider'
    );
  }

  return context;
}
