
import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'rentbhutan.db';

let databaseInstance = null;
let initializationPromise = null;

export async function initializeDatabase() {
  if (databaseInstance) {
    return databaseInstance;
  }

  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      const db = await SQLite.openDatabaseAsync(DATABASE_NAME);

      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY NOT NULL,
          full_name TEXT,
          email TEXT,
          phone TEXT,
          avatar TEXT,
          role TEXT,
          created_at TEXT,
          updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS properties (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          location TEXT,
          price REAL,
          bedrooms INTEGER,
          bathrooms INTEGER,
          type TEXT,
          furnished INTEGER DEFAULT 0,
          available INTEGER DEFAULT 1,
          listed TEXT,
          amenities TEXT,
          facilities TEXT,
          landlord TEXT,
          description TEXT,
          image_uri TEXT,
          created_by TEXT,
          sync_status TEXT DEFAULT 'local',
          updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS saved_properties (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id TEXT NOT NULL,
          property_id TEXT NOT NULL,
          created_at TEXT,
          UNIQUE(user_id, property_id)
        );

        CREATE TABLE IF NOT EXISTS chats (
          id TEXT PRIMARY KEY NOT NULL,
          property_id TEXT,
          tenant_id TEXT,
          landlord_id TEXT,
          title TEXT,
          last_message TEXT,
          time TEXT,
          unread_for_tenant INTEGER DEFAULT 0,
          unread_for_landlord INTEGER DEFAULT 0,
          metadata_json TEXT,
          updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS messages (
          id TEXT PRIMARY KEY NOT NULL,
          chat_id TEXT NOT NULL,
          text TEXT NOT NULL,
          sender TEXT,
          time TEXT,
          created_at TEXT,
          read INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS notifications (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          time TEXT,
          group_name TEXT,
          read INTEGER DEFAULT 0,
          metadata_json TEXT,
          created_at TEXT,
          role TEXT NOT NULL DEFAULT 'tenant',
          user_id TEXT
        );

        CREATE TABLE IF NOT EXISTS sync_queue (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          entity_type TEXT NOT NULL,
          entity_id TEXT NOT NULL,
          operation TEXT NOT NULL,
          payload_json TEXT,
          status TEXT DEFAULT 'pending',
          attempts INTEGER DEFAULT 0,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS app_metadata (
          key TEXT PRIMARY KEY NOT NULL,
          value TEXT
        );

        CREATE INDEX IF NOT EXISTS idx_properties_location
          ON properties(location);

        CREATE INDEX IF NOT EXISTS idx_messages_chat_id
          ON messages(chat_id);

        CREATE INDEX IF NOT EXISTS idx_sync_queue_status
          ON sync_queue(status);
      `);

      // Safely migrate existing notification tables.
      const notificationColumns = await db.getAllAsync(
        'PRAGMA table_info(notifications)'
      );

      const hasRoleColumn = notificationColumns.some(
        (column) => column.name === 'role'
      );

      if (!hasRoleColumn) {
        await db.execAsync(`
          ALTER TABLE notifications
          ADD COLUMN role TEXT NOT NULL DEFAULT 'tenant';
        `);
      }

      const hasNotificationUserId = notificationColumns.some(column => column.name === 'user_id');
      if (!hasNotificationUserId) await db.execAsync('ALTER TABLE notifications ADD COLUMN user_id TEXT');

      // Existing notifications without a role belong to the tenant
      // until their intended ownership is established.
      await db.runAsync(
        `UPDATE notifications
         SET role = 'tenant'
         WHERE role IS NULL OR role = ''`
      );

      await db.execAsync(`
        CREATE INDEX IF NOT EXISTS idx_notifications_role ON notifications(role);
        CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
        CREATE INDEX IF NOT EXISTS idx_saved_properties_user_id ON saved_properties(user_id);
        CREATE INDEX IF NOT EXISTS idx_properties_created_by ON properties(created_by);
      `);

      databaseInstance = db;
      return db;
    } catch (error) {
      initializationPromise = null;
      throw error;
    }
  })();

  return initializationPromise;
}
