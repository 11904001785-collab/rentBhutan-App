
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { initializeDatabase } from './database';

const DatabaseContext = createContext(null);

export function DatabaseProvider({ children }) {
  const [database, setDatabase] = useState(null);
  const [databaseReady, setDatabaseReady] = useState(false);
  const [databaseError, setDatabaseError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function setupDatabase() {
      try {
        const db = await initializeDatabase();

        if (isMounted) {
          setDatabase(db);
          setDatabaseReady(true);
        }
      } catch (error) {
        console.error('Database initialization failed:', error);

        if (isMounted) {
          setDatabaseError(error);
        }
      }
    }

    setupDatabase();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <DatabaseContext.Provider
      value={{
        database,
        databaseReady,
        databaseError,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);

  if (!context) {
    throw new Error(
      'useDatabase must be used inside DatabaseProvider'
    );
  }

  return context;
}
