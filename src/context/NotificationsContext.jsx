
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';

const NotificationsContext = createContext(null);

const INITIAL_NOTIFICATIONS = [
  {
    id: 'tenant-1',
    title: 'Your viewing request has been submitted.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'tenant-2',
    title: 'Your viewing request has been accepted.',
    time: '15 hours ago',
    read: false,
  },
  {
    id: 'tenant-3',
    title: 'A new property is available in your preferred location.',
    time: '21 hours ago',
    read: true,
  },
  {
    id: 'landlord-1',
    title: 'Your property listing has been updated.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'landlord-2',
    title: 'A tenant has sent a viewing request.',
    time: '15 hours ago',
    read: false,
  },
];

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
    metadata: row.metadata_json
      ? JSON.parse(row.metadata_json)
      : null,
  };
}

export function NotificationsProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [notifications, setNotifications] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [notificationsError, setNotificationsError] = useState(null);

  const loadNotifications = useCallback(async () => {
    if (!databaseReady || !database) return;

    try {
      setNotificationsLoading(true);
      setNotificationsError(null);

      const rows = await database.getAllAsync(
        `SELECT * FROM notifications
         ORDER BY created_at DESC`
      );

      setNotifications(rows.map(mapNotification));
    } catch (error) {
      console.error('Failed to load notifications:', error);
      setNotificationsError(error);
    } finally {
      setNotificationsLoading(false);
    }
  }, [database, databaseReady]);

  const seedNotifications = useCallback(async () => {
    if (!databaseReady || !database) return;

    const result = await database.getFirstAsync(
      'SELECT COUNT(*) AS total FROM notifications'
    );

    if (Number(result?.total || 0) > 0) return;

    const now = new Date();

    for (const notification of INITIAL_NOTIFICATIONS) {
      const isLandlord = notification.id.startsWith('landlord-');
      const role = isLandlord ? 'landlord' : 'tenant';

      const createdAt = new Date(
        now.getTime() -
          (notification.time === '1 hour ago' ? 60 : 15 * 60) *
            60 *
            1000
      ).toISOString();

      await database.runAsync(
        `INSERT INTO notifications (
          id,
          title,
          time,
          "read",
          metadata_json,
          created_at,
          role
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        notification.id,
        notification.title,
        notification.time,
        notification.read ? 1 : 0,
        null,
        createdAt,
        role
      );
    }
  }, [database, databaseReady]);

  useEffect(() => {
    if (!databaseReady || !database) return;

    let active = true;

    async function initialize() {
      try {
        await seedNotifications();

        if (active) {
          await loadNotifications();
        }
      } catch (error) {
        console.error('Notification initialization failed:', error);

        if (active) {
          setNotificationsError(error);
          setNotificationsLoading(false);
        }
      }
    }

    initialize();

    return () => {
      active = false;
    };
  }, [database, databaseReady, seedNotifications, loadNotifications]);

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
          'DELETE FROM notifications WHERE id = ?',
          String(id)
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
  }, [database, selectedIds]);

  const markAllAsRead = useCallback(async () => {
    if (!database) return;

    await database.runAsync(
      'UPDATE notifications SET "read" = 1'
    );

    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    );
  }, [database]);

  const markAsRead = useCallback(
    async (id) => {
      if (!database) return;

      await database.runAsync(
        'UPDATE notifications SET "read" = 1 WHERE id = ?',
        String(id)
      );

      setNotifications((current) =>
        current.map((item) =>
          item.id === String(id)
            ? { ...item, read: true }
            : item
        )
      );
    },
    [database]
  );

  const addNotification = useCallback(
    async (notification) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready.');
      }

      const id = String(
        notification.id || Date.now().toString()
      );

      const createdAt = new Date().toISOString();

      await database.runAsync(
        `INSERT INTO notifications (
          id,
          title,
          time,
          "read",
          metadata_json,
          created_at,
          role
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        id,
        notification.title || '',
        notification.time || 'Just now',
        notification.read ? 1 : 0,
        notification.metadata
          ? JSON.stringify(notification.metadata)
          : null,
        createdAt,
        notification.role === 'landlord' ? 'landlord' : 'tenant'
      );

      await loadNotifications();
    },
    [database, databaseReady, loadNotifications]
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
