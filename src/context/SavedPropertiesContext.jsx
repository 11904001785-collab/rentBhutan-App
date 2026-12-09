import React, { createContext, useContext, useState } from 'react';

const SavedPropertiesContext = createContext(null);

export function SavedPropertiesProvider({ children }) {
  const [savedIds, setSavedIds] = useState([]);

  const toggleSaved = (propertyId) => {
    setSavedIds((currentIds) =>
      currentIds.includes(propertyId)
        ? currentIds.filter((id) => id !== propertyId)
        : [...currentIds, propertyId]
    );
  };

  const isSaved = (propertyId) => savedIds.includes(propertyId);

  const removeSaved = (propertyId) => {
    setSavedIds((currentIds) =>
      currentIds.filter((id) => id !== propertyId)
    );
  };

  return (
    <SavedPropertiesContext.Provider
      value={{ savedIds, toggleSaved, isSaved, removeSaved }}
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