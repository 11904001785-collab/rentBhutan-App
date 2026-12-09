import React from 'react';
import { Stack } from 'expo-router';
import { COLORS } from '../constants/colors';
import { SavedPropertiesProvider } from '../context/SavedPropertiesContext';

export default function RootLayout() {
  return (
    <SavedPropertiesProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      />
    </SavedPropertiesProvider>
  );
}
