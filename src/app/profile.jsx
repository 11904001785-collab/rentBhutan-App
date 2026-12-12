
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { COLORS } from '../constants/colors';
import { useProfile } from '../context/ProfileContext';
import BottomNavigation from '../components/BottomNavigation';

export default function ProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const role = params.role === 'landlord' ? 'landlord' : 'tenant';

  const { profile } = useProfile();

  const openMenu = (item) => {
    const routes = {
      'Personal Information': '/edit-profile',
      'Change Password': '/reset-password',
      'Settings': '/settings',
      'Help & Support': '/help-support',
      'About App': '/about-app',
      'Privacy & Policy': '/privacy-policy',
      'Terms & Conditions': '/terms-conditions',
    };

    if (item === 'Logout') {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: () => router.replace('/login'),
          },
        ]
      );
      return;
    }

    const destination = routes[item];

    if (destination) {
      router.push({
        pathname: destination,
        params: { role },
      });
    }
  };

  const menuItems = [
    { title: 'Personal Information', icon: 'person-outline' },
    { title: 'Change Password', icon: 'lock-closed-outline' },
    { title: 'Settings', icon: 'settings-outline' },
    { title: 'Help & Support', icon: 'help-circle-outline' },
    { title: 'About App', icon: 'information-circle-outline' },
    { title: 'Privacy & Policy', icon: 'shield-checkmark-outline' },
    { title: 'Terms & Conditions', icon: 'document-text-outline' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.heading}>My Profile</Text>

          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              {profile.avatar ? (
                <Image
                  source={{ uri: profile.avatar }}
                  style={styles.avatar}
                />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Ionicons
                    name="person"
                    size={45}
                    color={COLORS.primary}
                  />
                </View>
              )}
            </View>

            <Text style={styles.name}>
              {profile.fullName || 'Your Name'}
            </Text>

            <Text style={styles.detail}>
              {profile.email || 'No email added'}
            </Text>

            <Text style={styles.detail}>
              {profile.phone || 'No phone number added'}
            </Text>

            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                {role === 'landlord' ? 'Landlord' : 'Tenant'}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                router.push({
                  pathname: '/edit-profile',
                  params: { role },
                })
              }
            >
              <Ionicons
                name="create-outline"
                size={18}
                color={COLORS.white}
              />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Account Settings</Text>

          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.title}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.lastMenuItem,
                ]}
                onPress={() => openMenu(item.title)}
              >
                <View style={styles.menuLeft}>
                  <Ionicons
                    name={item.icon}
                    size={21}
                    color={COLORS.primary}
                  />
                  <Text style={styles.menuText}>{item.title}</Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => openMenu('Logout')}
          >
            <Ionicons
              name="log-out-outline"
              size={21}
              color={COLORS.error}
            />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <Text style={styles.version}>RentBhutan · Version 1.0.0</Text>
        </ScrollView>

        <BottomNavigation role={role} active="profile" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 26,
  },
  heading: {
    fontSize: 25,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 22,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 28,
  },
  avatarContainer: {
    marginBottom: 13,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 7,
  },
  detail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 5,
  },
  roleBadge: {
    backgroundColor: COLORS.secondaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  roleText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  editButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginTop: 18,
    gap: 8,
  },
  editButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 13,
  },
  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
  },
  menuItem: {
    minHeight: 57,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  menuText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    padding: 15,
    marginTop: 22,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: 15,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 20,
  },
});
