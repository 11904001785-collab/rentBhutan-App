
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react';
import { CHAT_LIST } from '../data/chats';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(() =>
    CHAT_LIST.map((chat) => ({
      ...chat,
      id: String(chat.id),
      messages: (chat.messages || []).map((message) => ({
        ...message,
        id: String(message.id),
        sender: message.sender === 'me' ? 'tenant' : 'landlord',
      })),
      unreadFor: {
        tenant: Boolean(chat.unread),
        landlord: false,
      },
    }))
  );

  const sendMessage = useCallback((chatId, senderRole, text) => {
    const trimmed = text.trim();

    if (!trimmed || !['tenant', 'landlord'].includes(senderRole)) {
      return;
    }

    const newMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      sender: senderRole,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === String(chatId)
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: trimmed,
              time: 'Now',
              unreadFor: {
                tenant: senderRole !== 'tenant',
                landlord: senderRole !== 'landlord',
              },
            }
          : chat
      )
    );
  }, []);

  const markAsRead = useCallback((chatId, role) => {
    if (!['tenant', 'landlord'].includes(role)) return;

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === String(chatId)
          ? {
              ...chat,
              unreadFor: {
                ...chat.unreadFor,
                [role]: false,
              },
            }
          : chat
      )
    );
  }, []);

  return (
    <ChatContext.Provider
      value={{
        chats,
        sendMessage,
        markAsRead,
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
