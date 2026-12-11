
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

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

const POLICY_SECTIONS = [
  {
    title: '1. Introduction',
    content:
      'Welcome to RentBhutan. This Privacy Policy explains how the application handles information when you use its features. RentBhutan is designed to help tenants find rental properties and landlords manage property listings in Bhutan.',
  },
  {
    title: '2. Information We Handle',
    content:
      'Depending on the features you use, the application may store profile information such as your name, email address, and phone number. It may also store property information, saved properties, chat messages, and notification records.',
  },
  {
    title: '3. How Information Is Used',
    content:
      'Information is used to support the application features, including displaying your profile, managing property listings, saving favourite properties, maintaining conversations, and showing notifications.',
  },
  {
    title: '4. Data Storage',
    content:
      'In the current development version, application information is stored locally on your device using local database storage and device preferences. Cloud-based account authentication and synchronisation have not yet been implemented.',
  },
  {
    title: '5. Data Sharing',
    content:
      'The current development version does not implement a cloud-based data-sharing service. When online services and communication features are introduced, this policy will be updated to explain what information is shared, with whom, and for what purpose.',
  },
  {
    title: '6. Data Security',
    content:
      'We aim to protect information handled by the application. However, local device storage does not guarantee complete protection against unauthorised access. Users should protect their devices and avoid sharing sensitive information through the application.',
  },
  {
    title: '7. User Responsibilities',
    content:
      'Users should provide accurate information when using the application and should not upload or share information that they are not authorised to disclose.',
  },
  {
    title: '8. Changes to This Policy',
    content:
      'This Privacy Policy may be updated as RentBhutan develops new features and services. Any updated version should be made available within the application.',
  },
  {
    title: '9. Contact Information',
    content:
      'Official support contact information has not yet been configured for this development version of RentBhutan.',
  },
];

export default function PrivacyPolicyScreen() {
  const router = useRouter();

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

        <Text style={styles.headerTitle}>Privacy & Policy</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introduction card */}
        <View style={styles.introCard}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="shield-checkmark-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.introTitle}>Your Privacy Matters</Text>

          <Text style={styles.introDescription}>
            Learn how RentBhutan handles information when you use the app.
          </Text>
        </View>

        {/* Policy information */}
        <View style={styles.noticeCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.primary}
          />

          <Text style={styles.noticeText}>
            This policy describes the current development version of
            RentBhutan. It must be reviewed and updated before the app
            launches with online accounts and cloud services.
          </Text>
        </View>

        {POLICY_SECTIONS.map((section, index) => (
          <View style={styles.policySection} key={index}>
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <Text style={styles.sectionContent}>
              {section.content}
            </Text>
          </View>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerAppName}>RentBhutan</Text>

          <Text style={styles.footerText}>
            Find a place. Feel at home.
          </Text>

          <Text style={styles.copyright}>
            © 2026 RentBhutan
          </Text>
        </View>
      </ScrollView>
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
  introCard: {
    alignItems: 'center',
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 15,
    padding: 23,
    marginBottom: 18,
  },
  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  introTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginBottom: 7,
  },
  introDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.secondaryLight,
    padding: 13,
    borderRadius: 10,
    marginBottom: 25,
    gap: 9,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: COLORS.primaryDark,
  },
  policySection: {
    marginBottom: 23,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 13,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'justify',
  },
  footer: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 20,
    marginTop: 5,
  },
  footerAppName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  copyright: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 12,
  },
});
