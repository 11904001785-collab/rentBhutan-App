
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useDatabase } from '../database/DatabaseContext';

const SavedPropertiesContext = createContext(null);
const LOCAL_USER_ID = 'local-user';

export function SavedPropertiesProvider({ children }) {
  const { database, databaseReady } = useDatabase();

  const [savedIds, setSavedIds] = useState([]);
  const [savedLoading, setSavedLoading] = useState(true);
  const [savedError, setSavedError] = useState(null);

  const savedIdsRef = useRef([]);

  useEffect(() => {
    savedIdsRef.current = savedIds;
  }, [savedIds]);

  useEffect(() => {
    if (!databaseReady || !database) return;

    let isMounted = true;

    async function loadSavedProperties() {
      try {
        setSavedLoading(true);
        setSavedError(null);

        const rows = await database.getAllAsync(
          `SELECT property_id
           FROM saved_properties
           WHERE user_id = ?
           ORDER BY created_at DESC`,
          LOCAL_USER_ID
        );

        if (isMounted) {
          const ids = rows.map((row) => String(row.property_id));
          savedIdsRef.current = ids;
          setSavedIds(ids);
        }
      } catch (error) {
        console.error('Failed to load saved properties:', error);
        if (isMounted) setSavedError(error);
      } finally {
        if (isMounted) setSavedLoading(false);
      }
    }

    loadSavedProperties();

    return () => {
      isMounted = false;
    };
  }, [database, databaseReady]);

  const toggleSaved = useCallback(
    async (propertyId) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      const id = String(propertyId);
      const alreadySaved = savedIdsRef.current.includes(id);

      if (alreadySaved) {
        await database.runAsync(
          `DELETE FROM saved_properties
           WHERE user_id = ? AND property_id = ?`,
          LOCAL_USER_ID,
          id
        );

        const updatedIds = savedIdsRef.current.filter(
          (savedId) => savedId !== id
        );

        savedIdsRef.current = updatedIds;
        setSavedIds(updatedIds);
        return false;
      }

      await database.runAsync(
        `INSERT OR IGNORE INTO saved_properties
         (user_id, property_id, created_at)
         VALUES (?, ?, ?)`,
        LOCAL_USER_ID,
        id,
        new Date().toISOString()
      );

      const updatedIds = [...savedIdsRef.current, id];
      savedIdsRef.current = updatedIds;
      setSavedIds(updatedIds);

      return true;
    },
    [database, databaseReady]
  );

  const isSaved = useCallback(
    (propertyId) => savedIds.includes(String(propertyId)),
    [savedIds]
  );

  const removeSaved = useCallback(
    async (propertyId) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      const id = String(propertyId);

      await database.runAsync(
        `DELETE FROM saved_properties
         WHERE user_id = ? AND property_id = ?`,
        LOCAL_USER_ID,
        id
      );

      const updatedIds = savedIdsRef.current.filter(
        (savedId) => savedId !== id
      );

      savedIdsRef.current = updatedIds;
      setSavedIds(updatedIds);
    },
    [database, databaseReady]
  );

  return (
    <SavedPropertiesContext.Provider
      value={{
        savedIds,
        savedLoading,
        savedError,
        toggleSaved,
        isSaved,
        removeSaved,
      }}
    >
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties() {
  const context = useContext(SavedPropertiesContext);

  if (!context) {
    throw new Error(
      'useSavedProperties must be used inside SavedPropertiesProvider'
    );
  }

  return context;
}
