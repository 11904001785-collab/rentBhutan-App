
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import { PROPERTIES } from '../data/properties';
import { useDatabase } from '../database/DatabaseContext';

<<<<<<< HEAD
const PropertiesContext = createContext(null);

function parseJsonArray(value) {
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function propertyFromRow(row) {
=======
import { auth, db } from '../services/firebase';

import { onAuthStateChanged } from 'firebase/auth';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';

const PropertiesContext = createContext(null);

// --------------------------------------------------
// BHUTAN DZONGKHAGS
// --------------------------------------------------

export const DZONGKHAGS = [
  'Bumthang',
  'Chhukha',
  'Dagana',
  'Gasa',
  'Haa',
  'Lhuntse',
  'Mongar',
  'Paro',
  'Pema Gatshel',
  'Punakha',
  'Samdrup Jongkhar',
  'Samtse',
  'Sarpang',
  'Thimphu',
  'Trashigang',
  'Trashiyangtse',
  'Trongsa',
  'Tsirang',
  'Wangdue Phodrang',
  'Zhemgang',
];

// --------------------------------------------------
// LOCATION HELPERS
// --------------------------------------------------

export const parsePropertyLocation = (location = '') => {
  if (!location) {
    return {
      dzongkhag: '',
      locality: '',
    };
  }

  const parts = location
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 1) {
    return {
      dzongkhag: '',
      locality: parts[0],
    };
  }

  const first = parts[0];
  const second = parts[1];

  if (DZONGKHAGS.includes(first)) {
    return {
      dzongkhag: first,
      locality: second,
    };
  }

  if (DZONGKHAGS.includes(second)) {
    return {
      dzongkhag: second,
      locality: first,
    };
  }

  return {
    dzongkhag: first,
    locality: second,
  };
};

// --------------------------------------------------
// DATA HELPERS
// --------------------------------------------------

const parseJSON = (value, fallback = []) => {
  if (!value) return fallback;

  if (Array.isArray(value)) {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const propertyFromRow = (row) => {
  const locationParts = parsePropertyLocation(row.location);

>>>>>>> origin/local-rentbhutan
  return {
    id: String(row.id),
    title: row.title || '',
    location: row.location || '',
<<<<<<< HEAD
=======
    dzongkhag: locationParts.dzongkhag,
    locality: locationParts.locality,
>>>>>>> origin/local-rentbhutan
    price: Number(row.price) || 0,
    bedrooms: Number(row.bedrooms) || 0,
    bathrooms: Number(row.bathrooms) || 0,
    type: row.type || 'Apartment',
    furnished: Boolean(row.furnished),
<<<<<<< HEAD
    available: row.available !== 0,
    listed: row.listed || '',
    amenities: parseJsonArray(row.amenities),
    facilities: parseJsonArray(row.facilities),
    landlord: row.landlord || '',
    description: row.description || '',
    imageUri: row.image_uri || null,
  };
}

async function savePropertyToDatabase(database, property) {
  const now = new Date().toISOString();

  await database.runAsync(
    `INSERT INTO properties (
      id, title, location, price, bedrooms, bathrooms, type,
      furnished, available, listed, amenities, facilities,
      landlord, description, image_uri, sync_status, updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      location = excluded.location,
      price = excluded.price,
      bedrooms = excluded.bedrooms,
      bathrooms = excluded.bathrooms,
      type = excluded.type,
      furnished = excluded.furnished,
      available = excluded.available,
      listed = excluded.listed,
      amenities = excluded.amenities,
      facilities = excluded.facilities,
      landlord = excluded.landlord,
      description = excluded.description,
      image_uri = excluded.image_uri,
      sync_status = 'local',
      updated_at = excluded.updated_at`,
    String(property.id),
    property.title || '',
    property.location || '',
    Number(property.price) || 0,
    Number(property.bedrooms) || 0,
    Number(property.bathrooms) || 0,
    property.type || 'Apartment',
    property.furnished ? 1 : 0,
    property.available === false ? 0 : 1,
    property.listed || '',
    JSON.stringify(property.amenities || []),
    JSON.stringify(property.facilities || []),
    property.landlord || '',
    property.description || '',
    property.imageUri || null,
    'local',
    now
  );
}

export function PropertiesProvider({ children }) {
  const { database, databaseReady, databaseError } = useDatabase();
=======
    available: Boolean(row.available),
    listed: row.listed || '',
    amenities: parseJSON(row.amenities),
    facilities: parseJSON(row.facilities),
    landlord: row.landlord || '',
    description: row.description || '',
    imageUri: row.image_uri || '',
    createdBy: row.created_by || '',
    syncStatus: row.sync_status || 'local',
  };
};

const propertyFromFirestore = (
  document,
  existingProperty = null
) => {
  const data = document.data();
  const locationParts = parsePropertyLocation(data.location);

  return {
    id: document.id,
    title: data.title || '',
    location: data.location || '',
    dzongkhag: data.dzongkhag || locationParts.dzongkhag,
    locality: data.locality || locationParts.locality,
    price: Number(data.price) || 0,
    bedrooms: Number(data.bedrooms) || 0,
    bathrooms: Number(data.bathrooms) || 0,
    type: data.type || 'Apartment',
    furnished: Boolean(data.furnished),
    available: data.available !== false,
    listed: data.listed || '',
    amenities: Array.isArray(data.amenities)
      ? data.amenities
      : [],
    facilities: Array.isArray(data.facilities)
      ? data.facilities
      : [],
    landlord: data.landlord || '',
    description: data.description || '',
    imageUri: existingProperty?.imageUri || '',
    createdBy: data.createdBy || '',
    syncStatus: 'synced',
  };
};

const normalizeProperty = (property) => {
  const locationParts = parsePropertyLocation(property.location);

  const dzongkhag =
    property.dzongkhag || locationParts.dzongkhag;

  const locality =
    property.locality || locationParts.locality;

  return {
    ...property,
    dzongkhag,
    locality,
    location: [dzongkhag, locality].filter(Boolean).join(', '),
    price: Number(property.price) || 0,
    bedrooms: Number(property.bedrooms) || 0,
    bathrooms: Number(property.bathrooms) || 0,
    furnished: Boolean(property.furnished),
    available: property.available !== false,
    amenities: Array.isArray(property.amenities)
      ? property.amenities
      : [],
    facilities: Array.isArray(property.facilities)
      ? property.facilities
      : [],
  };
};

// --------------------------------------------------
// FIRESTORE DATA HELPER
// --------------------------------------------------

const propertyForFirestore = (property, userId) => {
  const normalized = normalizeProperty(property);

  return {
    title: normalized.title,
    location: normalized.location,
    dzongkhag: normalized.dzongkhag,
    locality: normalized.locality,
    price: normalized.price,
    bedrooms: normalized.bedrooms,
    bathrooms: normalized.bathrooms,
    type: normalized.type,
    furnished: normalized.furnished,
    available: normalized.available,
    listed: normalized.listed || '',
    amenities: normalized.amenities,
    facilities: normalized.facilities,
    landlord: normalized.landlord,
    description: normalized.description,
    createdBy: userId,
    status: 'published',
  };
};

// --------------------------------------------------
// SQLITE SAVE HELPER
// --------------------------------------------------

const savePropertyToDatabase = async (
  database,
  property,
  syncStatus = 'synced'
) => {
  if (!database) {
    throw new Error('SQLite database is not ready.');
  }

  const normalized = normalizeProperty(property);

  await database.runAsync(
    `INSERT OR REPLACE INTO properties (
      id,
      title,
      location,
      price,
      bedrooms,
      bathrooms,
      type,
      furnished,
      available,
      listed,
      amenities,
      facilities,
      landlord,
      description,
      image_uri,
      created_by,
      sync_status,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      String(normalized.id),
      normalized.title || '',
      normalized.location || '',
      normalized.price,
      normalized.bedrooms,
      normalized.bathrooms,
      normalized.type || 'Apartment',
      normalized.furnished ? 1 : 0,
      normalized.available ? 1 : 0,
      normalized.listed || '',
      JSON.stringify(normalized.amenities || []),
      JSON.stringify(normalized.facilities || []),
      normalized.landlord || '',
      normalized.description || '',
      normalized.imageUri || '',
      normalized.createdBy || null,
      syncStatus,
      new Date().toISOString(),
    ]
  );
};

// --------------------------------------------------
// PROVIDER
// --------------------------------------------------

export const PropertiesProvider = ({ children }) => {
  // IMPORTANT:
  // DatabaseContext returns an object, not the database directly.
  const {
    database,
    databaseReady,
    databaseError,
  } = useDatabase();
>>>>>>> origin/local-rentbhutan

  const [properties, setProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [propertiesError, setPropertiesError] = useState(null);

<<<<<<< HEAD
=======
  // ------------------------------------------------
  // LOAD LOCAL SQLITE PROPERTIES
  // ------------------------------------------------

  useEffect(() => {
    let isMounted = true;

    const loadLocalProperties = async () => {
      if (!databaseReady || !database) {
        if (databaseError && isMounted) {
          setPropertiesError('Unable to initialize the local database.');
          setPropertiesLoading(false);
        }
        return;
      }

      try {
        setPropertiesLoading(true);

        let rows = await database.getAllAsync(
          'SELECT * FROM properties ORDER BY updated_at DESC, id DESC'
        );

        // Add demo properties only if the table is empty.
        if (rows.length === 0) {
          for (const property of PROPERTIES) {
            const normalized = normalizeProperty(property);

            await savePropertyToDatabase(
              database,
              {
                ...normalized,
                id: String(normalized.id),
                createdBy: '',
              },
              'local'
            );
          }

          rows = await database.getAllAsync(
            'SELECT * FROM properties ORDER BY updated_at DESC, id DESC'
          );
        }

        if (isMounted) {
          setProperties(rows.map(propertyFromRow));
          setPropertiesError(null);
        }
      } catch (error) {
        console.error('SQLite property loading error:', error);

        if (isMounted) {
          setPropertiesError('Unable to load local properties.');
        }
      } finally {
        if (isMounted) {
          setPropertiesLoading(false);
        }
      }
    };

    loadLocalProperties();

    return () => {
      isMounted = false;
    };
  }, [database, databaseReady, databaseError]);

  // ------------------------------------------------
  // FIREBASE AUTHENTICATION AND FIRESTORE SYNC
  // ------------------------------------------------

>>>>>>> origin/local-rentbhutan
  useEffect(() => {
    if (!databaseReady || !database) return;

    let isMounted = true;

<<<<<<< HEAD
    async function loadProperties() {
      try {
        setPropertiesLoading(true);
        setPropertiesError(null);

        const result = await database.getFirstAsync(
          'SELECT COUNT(*) AS total FROM properties'
        );

        if (Number(result?.total || 0) === 0) {
          for (const property of PROPERTIES) {
            await savePropertyToDatabase(database, {
              ...property,
              id: String(property.id),
              imageUri: property.imageUri || null,
            });
          }
        }

        const rows = await database.getAllAsync(
          'SELECT * FROM properties ORDER BY updated_at DESC, id DESC'
        );

        if (isMounted) {
          setProperties(rows.map(propertyFromRow));
        }
      } catch (error) {
        console.error('Failed to load properties:', error);
        if (isMounted) setPropertiesError(error);
      } finally {
        if (isMounted) setPropertiesLoading(false);
      }
    }

    loadProperties();

    return () => {
      isMounted = false;
    };
  }, [database, databaseReady]);

  const addProperty = useCallback(
    async (data) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      const newProperty = {
        ...data,
        id: Date.now().toString(),
        listed: 'Listed just now',
      };

      await savePropertyToDatabase(database, newProperty);
      setProperties((current) => [newProperty, ...current]);

      return newProperty;
=======
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!user) {
          return;
        }

        try {
          const propertiesQuery = query(
            collection(db, 'properties'),
            where('status', '==', 'published')
          );

          const snapshot = await getDocs(propertiesQuery);

          if (!isMounted) return;

          const localRows = await database.getAllAsync(
            'SELECT * FROM properties'
          );

          const localProperties = localRows.map(propertyFromRow);

          for (const document of snapshot.docs) {
            const existingProperty = localProperties.find(
              (property) => property.id === document.id
            );

            const cloudProperty = propertyFromFirestore(
              document,
              existingProperty
            );

            await savePropertyToDatabase(
              database,
              cloudProperty,
              'synced'
            );
          }

          if (!isMounted) return;

          const updatedRows = await database.getAllAsync(
            'SELECT * FROM properties ORDER BY updated_at DESC, id DESC'
          );

          setProperties(updatedRows.map(propertyFromRow));
          setPropertiesError(null);
        } catch (error) {
          console.error('Firestore property sync error:', error);

          if (isMounted) {
            if (
              error.code === 'permission-denied' ||
              error.code === 'firestore/permission-denied'
            ) {
              setPropertiesError(
                'You do not have permission to access cloud properties.'
              );
            } else {
              setPropertiesError(
                'Unable to sync cloud properties. Showing locally saved properties.'
              );
            }
          }
        }
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [database, databaseReady]);

  // ------------------------------------------------
  // ADD PROPERTY
  // ------------------------------------------------

  const addProperty = useCallback(
    async (data) => {
      try {
        if (!databaseReady || !database) {
          throw new Error('Local database is not ready. Please try again.');
        }

        const user = auth.currentUser;

        if (!user) {
          throw new Error('Please log in before adding a property.');
        }

        const newProperty = normalizeProperty({
          ...data,
          id: '',
          listed: 'Listed just now',
          createdBy: user.uid,
        });

        // Save to Firestore first.
        const documentRef = await addDoc(
          collection(db, 'properties'),
          {
            ...propertyForFirestore(newProperty, user.uid),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          }
        );

        const savedProperty = {
          ...newProperty,
          id: documentRef.id,
          createdBy: user.uid,
          syncStatus: 'synced',
        };

        // Save a local SQLite copy.
        await savePropertyToDatabase(
          database,
          savedProperty,
          'synced'
        );

        setProperties((previous) => [
          savedProperty,
          ...previous.filter(
            (property) => property.id !== savedProperty.id
          ),
        ]);

        return savedProperty;
      } catch (error) {
        console.error('Add property error:', error);

        if (
          error.code === 'permission-denied' ||
          error.code === 'firestore/permission-denied'
        ) {
          throw new Error(
            'Permission denied. Check your Firebase account role and Firestore rules.'
          );
        }

        throw error;
      }
>>>>>>> origin/local-rentbhutan
    },
    [database, databaseReady]
  );

<<<<<<< HEAD
  const updateProperty = useCallback(
    async (id, data) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      const existingProperty = properties.find(
        (property) => String(property.id) === String(id)
      );

      if (!existingProperty) {
        throw new Error('Property not found.');
      }

      const updatedProperty = {
        ...existingProperty,
        ...data,
        id: existingProperty.id,
      };

      await savePropertyToDatabase(database, updatedProperty);

      setProperties((current) =>
        current.map((property) =>
          String(property.id) === String(id)
            ? updatedProperty
            : property
        )
      );

      return updatedProperty;
=======
  // ------------------------------------------------
  // UPDATE PROPERTY
  // ------------------------------------------------

  const updateProperty = useCallback(
    async (id, data) => {
      try {
        if (!databaseReady || !database) {
          throw new Error('Local database is not ready.');
        }

        const user = auth.currentUser;

        if (!user) {
          throw new Error('Please log in before updating a property.');
        }

        const existingProperty = properties.find(
          (property) => String(property.id) === String(id)
        );

        if (!existingProperty) {
          throw new Error('Property not found.');
        }

        if (existingProperty.createdBy !== user.uid) {
          throw new Error(
            'You are not allowed to update this property.'
          );
        }

        const updatedProperty = normalizeProperty({
          ...existingProperty,
          ...data,
          id: String(id),
          createdBy: user.uid,
        });

        await updateDoc(doc(db, 'properties', String(id)), {
          ...propertyForFirestore(updatedProperty, user.uid),
          updatedAt: serverTimestamp(),
        });

        await savePropertyToDatabase(
          database,
          updatedProperty,
          'synced'
        );

        setProperties((previous) =>
          previous.map((property) =>
            String(property.id) === String(id)
              ? {
                  ...updatedProperty,
                  syncStatus: 'synced',
                }
              : property
          )
        );

        return updatedProperty;
      } catch (error) {
        console.error('Update property error:', error);

        if (
          error.code === 'permission-denied' ||
          error.code === 'firestore/permission-denied'
        ) {
          throw new Error(
            'Permission denied. You can only update your own listings.'
          );
        }

        throw error;
      }
>>>>>>> origin/local-rentbhutan
    },
    [database, databaseReady, properties]
  );

<<<<<<< HEAD
  const deleteProperty = useCallback(
    async (id) => {
      if (!databaseReady || !database) {
        throw new Error('The database is not ready. Please try again.');
      }

      await database.runAsync(
        'DELETE FROM properties WHERE id = ?',
        String(id)
      );

      setProperties((current) =>
        current.filter(
          (property) => String(property.id) !== String(id)
        )
      );
    },
    [database, databaseReady]
  );

  const getProperty = useCallback(
    (id) =>
      properties.find(
        (property) => String(property.id) === String(id)
      ),
    [properties]
  );

  return (
    <PropertiesContext.Provider
      value={{
        properties,
        propertiesLoading,
        propertiesError: propertiesError || databaseError,
        addProperty,
        updateProperty,
        deleteProperty,
        getProperty,
      }}
    >
      {children}
    </PropertiesContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertiesContext);

  if (!context) {
    throw new Error('useProperties must be used inside PropertiesProvider');
  }

  return context;
}
=======
  // ------------------------------------------------
  // DELETE PROPERTY
  // ------------------------------------------------

  const deleteProperty = useCallback(
    async (id) => {
      try {
        if (!databaseReady || !database) {
          throw new Error('Local database is not ready.');
        }

        const user = auth.currentUser;

        if (!user) {
          throw new Error('Please log in before deleting a property.');
        }

        const existingProperty = properties.find(
          (property) => String(property.id) === String(id)
        );

        if (!existingProperty) {
          throw new Error('Property not found.');
        }

        if (existingProperty.createdBy !== user.uid) {
          throw new Error(
            'You are not allowed to delete this property.'
          );
        }

        await deleteDoc(doc(db, 'properties', String(id)));

        await database.runAsync(
          'DELETE FROM properties WHERE id = ?',
          [String(id)]
        );

        setProperties((previous) =>
          previous.filter(
            (property) => String(property.id) !== String(id)
          )
        );

        return true;
      } catch (error) {
        console.error('Delete property error:', error);

        if (
          error.code === 'permission-denied' ||
          error.code === 'firestore/permission-denied'
        ) {
          throw new Error(
            'Permission denied. You can only delete your own listings.'
          );
        }

        throw error;
      }
    },
    [database, databaseReady, properties]
  );

  // ------------------------------------------------
  // GET PROPERTY
  // ------------------------------------------------

  const getProperty = useCallback(
    (id) => {
      return (
        properties.find(
          (property) => String(property.id) === String(id)
        ) || null
      );
    },
    [properties]
  );

  // ------------------------------------------------
  // CONTEXT VALUE
  // ------------------------------------------------

  const value = {
    properties,
    propertiesLoading,
    propertiesError,
    addProperty,
    updateProperty,
    deleteProperty,
    getProperty,
  };

  return (
    <PropertiesContext.Provider value={value}>
      {children}
    </PropertiesContext.Provider>
  );
};

// --------------------------------------------------
// CUSTOM HOOK
// --------------------------------------------------

export const useProperties = () => {
  const context = useContext(PropertiesContext);

  if (!context) {
    throw new Error(
      'useProperties must be used inside PropertiesProvider.'
    );
  }

  return context;
};
>>>>>>> origin/local-rentbhutan
