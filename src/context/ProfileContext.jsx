
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';

const ProfileContext = createContext(null);
const LOCAL_USER_ID = 'local-user';

const DEFAULT_PROFILE = {
  fullName: 'RentBhutan User',
  email: '',
  phone: '+975',
  avatar: null,
  role: 'tenant',
};

function mapUser(row) {
  return {
    fullName: row.full_name || '',
    email: row.email || '',
    phone: row.phone || '',
    avatar: row.avatar || null,
    role: row.role || 'tenant',
  };
}

export function ProfileProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);

  useEffect(() => {
    if (!databaseReady || !database) return;

    let isMounted = true;

    async function loadProfile() {
      try {
        setProfileLoading(true);
        setProfileError(null);

        let user = await database.getFirstAsync(
          'SELECT * FROM users WHERE id = ?',
          LOCAL_USER_ID
        );

        if (!user) {
          const now = new Date().toISOString();

          await database.runAsync(
            `INSERT INTO users (
              id, full_name, email, phone, avatar, role,
              created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            LOCAL_USER_ID,
            DEFAULT_PROFILE.fullName,
            DEFAULT_PROFILE.email,
            DEFAULT_PROFILE.phone,
            null,
            DEFAULT_PROFILE.role,
            now,
            now
          );

          user = await database.getFirstAsync(
            'SELECT * FROM users WHERE id = ?',
            LOCAL_USER_ID
          );
        }

        if (isMounted && user) {
          setProfile(mapUser(user));
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
        if (isMounted) setProfileError(error);
      } finally {
        if (isMounted) setProfileLoading(false);
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [database, databaseReady]);

  const updateProfile = useCallback(
    async (updates) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      const updatedProfile = {
        ...profile,
        ...updates,
      };

      const now = new Date().toISOString();

      await database.runAsync(
        `INSERT INTO users (
          id, full_name, email, phone, avatar, role,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          full_name = excluded.full_name,
          email = excluded.email,
          phone = excluded.phone,
          avatar = excluded.avatar,
          role = excluded.role,
          updated_at = excluded.updated_at`,
        LOCAL_USER_ID,
        updatedProfile.fullName || '',
        updatedProfile.email || '',
        updatedProfile.phone || '',
        updatedProfile.avatar || null,
        updatedProfile.role || 'tenant',
        now,
        now
      );

      setProfile(updatedProfile);
      return updatedProfile;
    },
    [database, databaseReady, profile]
  );

  return (
    <ProfileContext.Provider
      value={{
        profile,
        updateProfile,
        profileLoading,
        profileError,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile must be used inside ProfileProvider');
  }

  return context;
}
