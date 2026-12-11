
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';

const NotificationsContext = createContext(null);

const INITIAL_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Your viewing request has been submitted.',
    time: '1 hour ago',
    group: 'Today',
    read: false,
  },
  {
    id: '2',
    title: 'Your viewing request has been accepted.',
    time: '15 hours ago',
    group: 'Yesterday',
    read: false,
  },
  {
    id: '3',
    title: 'A new property is available in your preferred location.',
    time: '21 hours ago',
    group: 'Yesterday',
    read: true,
  },
  {
    id: '4',
    title: 'Your property listing has been updated.',
    time: '30 hours ago',
    group: 'Yesterday',
    read: true,
  },
];

function formatDate() {
  return new Date().toISOString();
}

export function NotificationsProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [notifications, setNotifications] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [notificationsError, setNotificationsError] = useState(null);

  // Load notifications from SQLite.
  const loadNotifications = useCallback(async () => {
    if (!database) return;

    try {
      const rows = await database.getAllAsync(
        `SELECT * FROM notifications ORDER BY created_at DESC`
      );

      const loadedNotifications = rows.map((row) => ({
        id: String(row.id),
        title: row.title,
        time: row.time || '',
        group: row.group_name || 'Today',
        read: Boolean(row.read),
        metadata: row.metadata_json
          ? JSON.parse(row.metadata_json)
          : {},
      }));

      setNotifications(loadedNotifications);
      setNotificationsError(null);
    } catch (error) {
      console.error('Failed to load notifications:', error);
      setNotificationsError(error.message);
    }
  }, [database]);

  // Insert sample notifications only when the table is empty.
  const seedNotifications = useCallback(async () => {
    if (!database) return;

    const result = await database.getFirstAsync(
      'SELECT COUNT(*) AS total FROM notifications'
    );

    if (Number(result?.total || 0) > 0) return;

    const now = Date.now();

    for (let index = 0; index < INITIAL_NOTIFICATIONS.length; index++) {
      const item = INITIAL_NOTIFICATIONS[index];

      const createdAt = new Date(
        now - index * 60 * 60 * 1000
      ).toISOString();

      await database.runAsync(
        `INSERT OR IGNORE INTO notifications (
          id, title, time, group_name, read,
          metadata_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        item.id,
        item.title,
        item.time,
        item.group,
        item.read ? 1 : 0,
        JSON.stringify({}),
        createdAt
      );
    }
  }, [database]);

  // Initialize notification storage.
  useEffect(() => {
    let active = true;

    async function initializeNotifications() {
      if (!databaseReady || !database) return;

      try {
        setNotificationsLoading(true);

        await seedNotifications();
        await loadNotifications();
      } catch (error) {
        console.error('Notification initialization failed:', error);

        if (active) {
          setNotificationsError(error.message);
        }
      } finally {
        if (active) {
          setNotificationsLoading(false);
        }
      }
    }

    initializeNotifications();

    return () => {
      active = false;
    };
  }, [databaseReady, database, seedNotifications, loadNotifications]);

  // Select or deselect one notification.
  const toggleSelection = useCallback((id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }, []);

  // Select all notifications or clear the selection.
  const selectAll = useCallback(() => {
    setSelectedIds((previous) =>
      previous.length === notifications.length
        ? []
        : notifications.map((item) => item.id)
    );
  }, [notifications]);

  // Delete selected notifications from SQLite.
  const deleteSelected = useCallback(async () => {
    if (!database || selectedIds.length === 0) return;

    try {
      const placeholders = selectedIds.map(() => '?').join(', ');

      await database.runAsync(
        `DELETE FROM notifications WHERE id IN (${placeholders})`,
        ...selectedIds
      );

      setSelectedIds([]);
      await loadNotifications();
    } catch (error) {
      console.error('Failed to delete notifications:', error);
      setNotificationsError(error.message);
    }
  }, [database, selectedIds, loadNotifications]);

  // Mark every notification as read.
  const markAllAsRead = useCallback(async () => {
    if (!database) return;

    try {
      await database.runAsync(
        'UPDATE notifications SET read = 1'
      );

      await loadNotifications();
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
      setNotificationsError(error.message);
    }
  }, [database, loadNotifications]);

  // Mark one notification as read.
  const markAsRead = useCallback(async (id) => {
    if (!database) return;

    try {
      await database.runAsync(
        'UPDATE notifications SET read = 1 WHERE id = ?',
        String(id)
      );

      await loadNotifications();
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      setNotificationsError(error.message);
    }
  }, [database, loadNotifications]);

  // Add a new notification.
  const addNotification = useCallback(async (notification) => {
    if (!database || !notification?.title) return;

    try {
      const id = String(
        notification.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      );

      const createdAt = formatDate();

      await database.runAsync(
        `INSERT INTO notifications (
          id, title, time, group_name, read,
          metadata_json, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        id,
        notification.title,
        notification.time || 'Just now',
        notification.group || 'Today',
        notification.read ? 1 : 0,
        JSON.stringify(notification.metadata || {}),
        createdAt
      );

      await loadNotifications();
    } catch (error) {
      console.error('Failed to add notification:', error);
      setNotificationsError(error.message);
    }
  }, [database, loadNotifications]);

  return (
    <NotificationsContext.Provider
      value={{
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
      }}
    >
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
