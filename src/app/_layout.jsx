
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

import { DatabaseProvider } from '../database/DatabaseContext';

import { SavedPropertiesProvider } from '../context/SavedPropertiesContext';
import { PropertiesProvider } from '../context/PropertiesContext';
import { ChatProvider } from '../context/ChatContext';
import { NotificationsProvider } from '../context/NotificationsContext';
import { ProfileProvider } from '../context/ProfileContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar
        style="dark"
        backgroundColor={COLORS.background}
      />

      <DatabaseProvider>
        <ProfileProvider>
          <NotificationsProvider>
            <ChatProvider>
              <PropertiesProvider>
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
              </PropertiesProvider>
            </ChatProvider>
          </NotificationsProvider>
        </ProfileProvider>
      </DatabaseProvider>
    </SafeAreaProvider>
  );
}
