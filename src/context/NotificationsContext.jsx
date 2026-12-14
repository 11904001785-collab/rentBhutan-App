
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';
import { useProfile } from './ProfileContext';
import { auth } from '../services/firebase';

const NotificationsContext = createContext(null);


function getDateGroup(dateValue) {
  if (!dateValue) return 'Today';

  const date = new Date(dateValue);
  const now = new Date();

  if (Number.isNaN(date.getTime())) return 'Today';

  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (sameDay) return 'Today';

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate();

  return isYesterday ? 'Yesterday' : 'Earlier';
}

function mapNotification(row) {
  return {
    id: String(row.id),
    title: row.title || '',
    time: row.time || '',
    group: getDateGroup(row.created_at),
    read: Boolean(row.read),
    metadata: (() => { try { return row.metadata_json ? JSON.parse(row.metadata_json) : null; } catch { return null; } })(),
  };
}

export function NotificationsProvider({ children }) {
  const { database, databaseReady } = useDatabase();
  const { userId, profile } = useProfile();
  const role = profile?.role === 'landlord' ? 'landlord' : 'tenant';

  const [notifications, setNotifications] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [notificationsError, setNotificationsError] = useState(null);

  const loadNotifications = useCallback(async () => {
    if (!databaseReady || !database || !userId || auth.currentUser?.uid !== userId) { setNotifications([]); setNotificationsLoading(false); return; }

    try {
      setNotificationsLoading(true);
      setNotificationsError(null);

      const rows = await database.getAllAsync(
        `SELECT * FROM notifications WHERE user_id = ? AND role = ?
         ORDER BY created_at DESC`, userId, role
      );

      setNotifications(rows.map(mapNotification));
    } catch (error) {
      console.error('Failed to load notifications:', error);
      setNotificationsError(error);
    } finally {
      setNotificationsLoading(false);
    }
  }, [database, databaseReady, userId, role]);

  useEffect(() => { loadNotifications(); }, [loadNotifications]);

  const toggleSelection = useCallback((id) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }, []);

  const selectAll = useCallback(() => {
    setSelectedIds((current) =>
      current.length === notifications.length
        ? []
        : notifications.map((item) => item.id)
    );
  }, [notifications]);

  const deleteSelected = useCallback(async () => {
    if (!database || selectedIds.length === 0) return;

    try {
      for (const id of selectedIds) {
        await database.runAsync(
          'DELETE FROM notifications WHERE id = ? AND user_id = ?',
          String(id), userId
        );
      }

      setNotifications((current) =>
        current.filter((item) => !selectedIds.includes(item.id))
      );

      setSelectedIds([]);
    } catch (error) {
      console.error('Failed to delete notifications:', error);
      throw error;
    }
  }, [database, selectedIds, userId]);

  const markAllAsRead = useCallback(async () => {
    if (!database) return;

    await database.runAsync(
      'UPDATE notifications SET "read" = 1 WHERE user_id = ? AND role = ?', userId, role
    );

    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    );
  }, [database, userId, role]);

  const markAsRead = useCallback(
    async (id) => {
      if (!database) return;

      await database.runAsync(
        'UPDATE notifications SET "read" = 1 WHERE id = ? AND user_id = ?',
        String(id), userId
      );

      setNotifications((current) =>
        current.map((item) =>
          item.id === String(id)
            ? { ...item, read: true }
            : item
        )
      );
    },
    [database, userId]
  );

  const addNotification = useCallback(
    async (notification) => {
      if (!databaseReady || !database || !userId || auth.currentUser?.uid !== userId) {
        throw new Error('Sign in before creating a notification.');
      }

      const id = String(
        notification.id || Date.now().toString()
      );

      const createdAt = new Date().toISOString();

      await database.runAsync(
        `INSERT INTO notifications (id,title,time,"read",metadata_json,created_at,role,user_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        notification.title || '',
        notification.time || 'Just now',
        notification.read ? 1 : 0,
        notification.metadata
          ? JSON.stringify(notification.metadata)
          : null,
        createdAt,
        role,
        userId
      );

      await loadNotifications();
    },
    [database, databaseReady, loadNotifications, role, userId]
  );

  const value = useMemo(
    () => ({
      notifications,
      selectedIds,
      notificationsLoading,
      notificationsError,
      toggleSelection,
      selectAll,
      deleteSelected,
      markAllAsRead,
      markAsRead,
      addNotification,
      refreshNotifications: loadNotifications,
    }),
    [
      notifications,
      selectedIds,
      notificationsLoading,
      notificationsError,
      toggleSelection,
      selectAll,
      deleteSelected,
      markAllAsRead,
      markAsRead,
      addNotification,
      loadNotifications,
    ]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);

  if (!context) {
    throw new Error(
      'useNotifications must be used inside NotificationsProvider'
    );
  }

  return context;
}
