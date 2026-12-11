
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';

import { CHAT_LIST } from '../data/chats';
import { useDatabase } from '../database/DatabaseContext';

const ChatContext = createContext(null);

function parseMetadata(json) {
  try {
    return json ? JSON.parse(json) : {};
  } catch {
    return {};
  }
}

function formatTime(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ChatProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [chats, setChats] = useState([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [chatError, setChatError] = useState(null);

  // Load conversations and their messages from SQLite.
  const loadChats = useCallback(async () => {
    if (!database) return;

    try {
      const rows = await database.getAllAsync(`
        SELECT *
        FROM chats
        ORDER BY updated_at DESC
      `);

      const loadedChats = [];

      for (const row of rows) {
        const metadata = parseMetadata(row.metadata_json);

        const messages = await database.getAllAsync(
          `SELECT *
           FROM messages
           WHERE chat_id = ?
           ORDER BY created_at ASC`,
          row.id
        );

        loadedChats.push({
          id: String(row.id),
          name: metadata.name || row.title || 'Unknown',
          avatar: metadata.avatar || '?',
          group: Boolean(metadata.group),
          property: metadata.property || '',
          price: metadata.price || '',
          lastMessage: row.last_message || '',
          time: row.time || '',
          unreadFor: {
            tenant: Boolean(row.unread_for_tenant),
            landlord: Boolean(row.unread_for_landlord),
          },
          messages: messages.map((message) => ({
            id: String(message.id),
            text: message.text,
            sender: message.sender,
            time: message.time || '',
            createdAt: message.created_at,
            read: Boolean(message.read),
          })),
        });
      }

      setChats(loadedChats);
      setChatError(null);
    } catch (error) {
      console.error('Failed to load chats:', error);
      setChatError(error.message);
    }
  }, [database]);

  // Insert the existing sample conversations only when
  // the database has no conversations yet.
  const seedChats = useCallback(async () => {
    if (!database) return;

    const result = await database.getFirstAsync(
      'SELECT COUNT(*) AS total FROM chats'
    );

    if (Number(result?.total || 0) > 0) {
      return;
    }

    const baseTime = Date.now();

    for (let chatIndex = 0; chatIndex < CHAT_LIST.length; chatIndex++) {
      const chat = CHAT_LIST[chatIndex];

      const chatId = String(chat.id);
      const messages = chat.messages || [];
      const metadata = {
        name: chat.name,
        avatar: chat.avatar,
        group: Boolean(chat.group),
        property: chat.property || '',
        price: chat.price || '',
      };

      const latestMessage =
        messages.length > 0
          ? messages[messages.length - 1].text
          : chat.lastMessage || '';

      const createdAt = new Date(
        baseTime + chatIndex
      ).toISOString();

      await database.runAsync(
        `INSERT OR IGNORE INTO chats (
          id,
          title,
          last_message,
          time,
          unread_for_tenant,
          unread_for_landlord,
          metadata_json,
          updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        chatId,
        chat.name,
        latestMessage,
        chat.time || '',
        chat.unread ? 1 : 0,
        0,
        JSON.stringify(metadata),
        createdAt
      );

      for (let messageIndex = 0; messageIndex < messages.length; messageIndex++) {
        const message = messages[messageIndex];

        const messageId =
          `seed-${chatId}-message-${messageIndex + 1}`;

        const messageCreatedAt = new Date(
          baseTime + chatIndex + messageIndex
        ).toISOString();

        const sender =
          message.sender === 'me' ? 'tenant' : 'landlord';

        await database.runAsync(
          `INSERT OR IGNORE INTO messages (
            id,
            chat_id,
            text,
            sender,
            time,
            created_at,
            read
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          messageId,
          chatId,
          message.text,
          sender,
          message.time || '',
          messageCreatedAt,
          0
        );
      }
    }
  }, [database]);

  // Initialize sample data if necessary, then load SQLite data.
  useEffect(() => {
    let active = true;

    async function initializeChats() {
      if (!databaseReady || !database) return;

      try {
        setChatsLoading(true);

        await seedChats();
        await loadChats();
      } catch (error) {
        console.error('Chat initialization failed:', error);

        if (active) {
          setChatError(error.message);
        }
      } finally {
        if (active) {
          setChatsLoading(false);
        }
      }
    }

    initializeChats();

    return () => {
      active = false;
    };
  }, [databaseReady, database, seedChats, loadChats]);

  // Save a new message in SQLite.
  const sendMessage = useCallback(
    async (chatId, senderRole, text) => {
      const trimmed = text.trim();

      if (
        !database ||
        !trimmed ||
        !['tenant', 'landlord'].includes(senderRole)
      ) {
        return;
      }

      try {
        const id =
          `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

        const now = new Date();
        const createdAt = now.toISOString();
        const time = formatTime(now);

        await database.runAsync(
          `INSERT INTO messages (
            id,
            chat_id,
            text,
            sender,
            time,
            created_at,
            read
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          id,
          String(chatId),
          trimmed,
          senderRole,
          time,
          createdAt,
          0
        );

        await database.runAsync(
          `UPDATE chats
           SET last_message = ?,
               time = ?,
               unread_for_tenant = ?,
               unread_for_landlord = ?,
               updated_at = ?
           WHERE id = ?`,
          trimmed,
          time,
          senderRole === 'tenant' ? 0 : 1,
          senderRole === 'landlord' ? 0 : 1,
          createdAt,
          String(chatId)
        );

        await loadChats();
      } catch (error) {
        console.error('Failed to save message:', error);
        setChatError(error.message);
      }
    },
    [database, loadChats]
  );

  // Mark a conversation as read for the selected role.
  const markAsRead = useCallback(
    async (chatId, role) => {
      if (
        !database ||
        !['tenant', 'landlord'].includes(role)
      ) {
        return;
      }

      try {
        const unreadColumn =
          role === 'tenant'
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
          role
        );

        await loadChats();
      } catch (error) {
        console.error('Failed to mark chat as read:', error);
      }
    },
    [database, loadChats]
  );

  return (
    <ChatContext.Provider
      value={{
        chats,
        chatsLoading,
        chatError,
        sendMessage,
        markAsRead,
        refreshChats: loadChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChats() {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error('useChats must be used inside ChatProvider');
  }

  return context;
}
