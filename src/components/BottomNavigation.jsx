
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

const TENANT_TABS = [
  {
    label: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
    route: '/tenant-home',
    key: 'home',
  },
  {
    label: 'Saved',
    icon: 'heart-outline',
    activeIcon: 'heart',
    route: '/saved-properties',
    key: 'saved',
  },
  {
    label: 'Chat',
    icon: 'chatbubble-ellipses-outline',
    activeIcon: 'chatbubble-ellipses',
    route: '/chats',
    key: 'chat',
  },
  {
    label: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
    route: '/profile',
    key: 'profile',
  },
];

const LANDLORD_TABS = [
  {
    label: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
    route: '/landlord-home',
    key: 'home',
  },
  {
    label: 'My Property',
    icon: 'business-outline',
    activeIcon: 'business',
    route: '/my-properties',
    key: 'properties',
  },
  {
    label: 'Chat',
    icon: 'chatbubble-ellipses-outline',
    activeIcon: 'chatbubble-ellipses',
    route: '/chats',
    key: 'chat',
  },
  {
    label: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
    route: '/profile',
    key: 'profile',
  },
];

export default function BottomNavigation({ role = 'tenant', active = 'home' }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabs = role === 'landlord' ? LANDLORD_TABS : TENANT_TABS;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {tabs.map((tab) => {
        const selected = active === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected }}
            onPress={() =>
              router.replace({
                pathname: tab.route,
                params: { role },
              })
            }
          >
            <Ionicons
              name={selected ? tab.activeIcon : tab.icon}
              size={24}
              color={selected ? COLORS.primary : '#777777'}
            />
            <Text style={[styles.label, selected && styles.activeLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 64,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: 8,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 10,
    zIndex: 10,
    flexShrink: 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 48,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    color: '#555555',
  },
  activeLabel: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
