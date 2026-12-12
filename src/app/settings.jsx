
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const SETTINGS_KEY = '@rentbhutan_settings';

const DEFAULT_SETTINGS = {
  notifications: true,
  chatMessages: true,
  propertyUpdates: true,
};

const COLORS = {
  primary: '#2B5B9E',
  primaryDark: '#1F477C',
  secondaryLight: '#EEF3FA',
  background: '#FFFFFF',
  backgroundLight: '#F2F3F5',
  border: '#E5E7EB',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  white: '#FFFFFF',
};

export default function SettingsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const role = params.role === 'landlord' ? 'landlord' : 'tenant';

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  // Load saved settings when the screen opens.
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedSettings = await AsyncStorage.getItem(SETTINGS_KEY);

        if (savedSettings) {
          const parsedSettings = JSON.parse(savedSettings);

          setSettings({
            ...DEFAULT_SETTINGS,
            ...parsedSettings,
          });
        }
      } catch (error) {
        console.log('Error loading settings:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  // Update a setting and save it on the device.
  const toggleSetting = async (key, value) => {
    const updatedSettings = {
      ...settings,
      [key]: value,
    };

    // Turning off the main notification switch also disables
    // the individual notification preferences.
    if (key === 'notifications' && !value) {
      updatedSettings.chatMessages = false;
      updatedSettings.propertyUpdates = false;
    }

    setSettings(updatedSettings);

    try {
      await AsyncStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify(updatedSettings)
      );
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const SettingItem = ({ title, description, value, onValueChange, disabled }) => (
    <View style={[styles.settingItem, disabled && styles.disabledItem]}>
      <View style={styles.settingTextContainer}>
        <Text style={[styles.settingTitle, disabled && styles.disabledText]}>
          {title}
        </Text>
        <Text style={styles.settingDescription}>
          {description}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{
          false: '#D1D5DB',
          true: '#9BB7DC',
        }}
        thumbColor={value ? COLORS.primary : '#F4F4F5'}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color={COLORS.text} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Settings</Text>

        <View style={styles.headerRight} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading settings...</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.pageDescription}>
            Manage your app preferences and notification settings.
          </Text>

          {/* Notifications */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons
                name="notifications-outline"
                size={21}
                color={COLORS.primary}
              />
              <Text style={styles.sectionTitle}>Notifications</Text>
            </View>

            <View style={styles.settingsCard}>
              <SettingItem
                title="Allow Notifications"
                description="Enable or disable all app notification preferences."
                value={settings.notifications}
                onValueChange={(value) =>
                  toggleSetting('notifications', value)
                }
              />

              <View style={styles.separator} />

              <SettingItem
                title="Chat Messages"
                description="Receive notification preferences for new messages."
                value={settings.chatMessages}
                disabled={!settings.notifications}
                onValueChange={(value) =>
                  toggleSetting('chatMessages', value)
                }
              />

              <View style={styles.separator} />

              <SettingItem
                title="Property Updates"
                description="Receive notification preferences about property updates."
                value={settings.propertyUpdates}
                disabled={!settings.notifications}
                onValueChange={(value) =>
                  toggleSetting('propertyUpdates', value)
                }
              />
            </View>
          </View>

          {/* App information */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons
                name="information-circle-outline"
                size={21}
                color={COLORS.primary}
              />
              <Text style={styles.sectionTitle}>App Information</Text>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Application</Text>
                <Text style={styles.infoValue}>RentBhutan</Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Version</Text>
                <Text style={styles.infoValue}>1.0.0</Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Account Type</Text>
                <Text style={styles.infoValue}>
                  {role === 'landlord' ? 'Landlord' : 'Tenant'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.noteContainer}>
            <Ionicons
              name="shield-checkmark-outline"
              size={19}
              color={COLORS.primary}
            />
            <Text style={styles.noteText}>
              Your preferences are saved on this device. Actual notification
              delivery will be connected during backend integration.
            </Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerRight: {
    width: 40,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 35,
  },
  pageDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    marginBottom: 25,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 9,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 15,
  },
  settingItem: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    gap: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 5,
  },
  settingDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  disabledItem: {
    opacity: 0.45,
  },
  disabledText: {
    color: COLORS.textSecondary,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  infoCard: {
    backgroundColor: COLORS.backgroundLight,
    borderRadius: 13,
    paddingHorizontal: 15,
  },
  infoRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.primaryDark,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});
