import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import { PROPERTIES } from '../data/properties';
import { useDatabase } from '../database/DatabaseContext';

const PropertiesContext = createContext(null);

export const DZONGKHAGS = [
  'Bumthang',
  'Chhukha',
  'Dagana',
  'Gasa',
  'Haa',
  'Lhuentse',
  'Mongar',
  'Paro',
  'Pemagatshel',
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

function parseJsonArray(value) {
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Supports both the new format "Thimphu, Semtokha" and older records
// saved as "Semtokha, Thimphu".
export function parsePropertyLocation(location = '') {
  const parts = String(location)
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return { dzongkhag: 'Thimphu', locality: '' };
  }

  const firstIsDzongkhag = DZONGKHAGS.some(
    (item) => item.toLowerCase() === parts[0].toLowerCase()
  );
  const secondIsDzongkhag = parts.length > 1 && DZONGKHAGS.some(
    (item) => item.toLowerCase() === parts[1].toLowerCase()
  );

  if (firstIsDzongkhag) {
    return { dzongkhag: parts[0], locality: parts.slice(1).join(', ') };
  }

  if (secondIsDzongkhag) {
    return { dzongkhag: parts[1], locality: parts[0] };
  }

  // Legacy records without a recognised dzongkhag remain visible under
  // Thimphu until the landlord edits their address.
  return { dzongkhag: 'Thimphu', locality: parts.join(', ') };
}

function propertyFromRow(row) {
  const location = row.location || '';
  const { dzongkhag, locality } = parsePropertyLocation(location);

  return {
    id: String(row.id),
    title: row.title || '',
    location,
    dzongkhag,
    locality,
    price: Number(row.price) || 0,
    bedrooms: Number(row.bedrooms) || 0,
    bathrooms: Number(row.bathrooms) || 0,
    type: row.type || 'Apartment',
    furnished: Boolean(row.furnished),
    available: row.available !== 0,
    listed: row.listed || '',
    amenities: parseJsonArray(row.amenities),
    facilities: parseJsonArray(row.facilities),
    landlord: row.landlord || '',
    description: row.description || '',
    imageUri: row.image_uri || null,
  };
}

function normalizeProperty(property) {
  const parsed = parsePropertyLocation(property.location || '');
  const dzongkhag = property.dzongkhag || parsed.dzongkhag;
  const locality = property.locality ?? parsed.locality;

  return {
    ...property,
    dzongkhag,
    locality,
    // Store a consistent, searchable format in SQLite.
    location: locality ? `${dzongkhag}, ${locality}` : dzongkhag,
  };
}

async function savePropertyToDatabase(database, property) {
  const normalized = normalizeProperty(property);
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
    String(normalized.id),
    normalized.title || '',
    normalized.location || '',
    Number(normalized.price) || 0,
    Number(normalized.bedrooms) || 0,
    Number(normalized.bathrooms) || 0,
    normalized.type || 'Apartment',
    normalized.furnished ? 1 : 0,
    normalized.available === false ? 0 : 1,
    normalized.listed || '',
    JSON.stringify(normalized.amenities || []),
    JSON.stringify(normalized.facilities || []),
    normalized.landlord || '',
    normalized.description || '',
    normalized.imageUri || null,
    'local',
    now
  );

  return normalized;
}

export function PropertiesProvider({ children }) {
  const { database, databaseReady, databaseError } = useDatabase();
  const [properties, setProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [propertiesError, setPropertiesError] = useState(null);

  useEffect(() => {
    if (!databaseReady || !database) return;
    let isMounted = true;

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

        if (isMounted) setProperties(rows.map(propertyFromRow));
      } catch (error) {
        console.error('Failed to load properties:', error);
        if (isMounted) setPropertiesError(error);
      } finally {
        if (isMounted) setPropertiesLoading(false);
      }
    }

    loadProperties();
    return () => { isMounted = false; };
  }, [database, databaseReady]);

  const addProperty = useCallback(async (data) => {
    if (!databaseReady || !database) {
      throw new Error('The database is not ready. Please try again.');
    }

    const newProperty = normalizeProperty({
      ...data,
      id: Date.now().toString(),
      listed: 'Listed just now',
    });
    await savePropertyToDatabase(database, newProperty);
    setProperties((current) => [newProperty, ...current]);
    return newProperty;
  }, [database, databaseReady]);

  const updateProperty = useCallback(async (id, data) => {
    if (!databaseReady || !database) {
      throw new Error('The database is not ready. Please try again.');
    }

    const existingProperty = properties.find(
      (property) => String(property.id) === String(id)
    );
    if (!existingProperty) throw new Error('Property not found.');

    const updatedProperty = normalizeProperty({
      ...existingProperty,
      ...data,
      id: existingProperty.id,
    });
    await savePropertyToDatabase(database, updatedProperty);
    setProperties((current) => current.map((property) =>
      String(property.id) === String(id) ? updatedProperty : property
    ));
    return updatedProperty;
  }, [database, databaseReady, properties]);

  const deleteProperty = useCallback(async (id) => {
    if (!databaseReady || !database) {
      throw new Error('The database is not ready. Please try again.');
    }
    await database.runAsync('DELETE FROM properties WHERE id = ?', String(id));
    setProperties((current) => current.filter(
      (property) => String(property.id) !== String(id)
    ));
  }, [database, databaseReady]);

  const getProperty = useCallback(
    (id) => properties.find((property) => String(property.id) === String(id)),
    [properties]
  );

  return (
    <PropertiesContext.Provider value={{
      properties,
      propertiesLoading,
      propertiesError: propertiesError || databaseError,
      addProperty,
      updateProperty,
      deleteProperty,
      getProperty,
    }}>
      {children}
    </PropertiesContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertiesContext);
  if (!context) throw new Error('useProperties must be used inside PropertiesProvider');
  return context;
}
