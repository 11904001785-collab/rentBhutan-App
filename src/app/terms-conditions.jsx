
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
  border: '#E5E7EB',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  white: '#FFFFFF',
};

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content:
      'By accessing or using RentBhutan, you agree to follow these Terms & Conditions. If you do not agree with these terms, you should not use the application.',
  },
  {
    title: '2. About RentBhutan',
    content:
      'RentBhutan is a mobile application designed to connect tenants and landlords in Bhutan. It provides features for browsing rental properties, managing listings, saving properties, and communicating with other users.',
  },
  {
    title: '3. User Accounts and Information',
    content:
      'Users are expected to provide accurate and appropriate information when using the application. You are responsible for the information submitted through your account and for maintaining the security of your device and account access.',
  },
  {
    title: '4. Tenant Responsibilities',
    content:
      'Tenants should review property information carefully and communicate respectfully with landlords. Before making rental decisions or payments, tenants should independently confirm property details, availability, rental conditions, and the identity of the person offering the property.',
  },
  {
    title: '5. Landlord Responsibilities',
    content:
      'Landlords should provide accurate property descriptions, rental prices, photographs, locations, and availability information. Landlords should only list properties they are authorised to offer for rent and should respond to enquiries honestly and respectfully.',
  },
  {
    title: '6. Property Listings',
    content:
      'Property information displayed in RentBhutan may be provided by users. Users should not assume that every listing or property detail has been independently verified. Property availability, prices, and rental conditions should be confirmed directly with the relevant landlord.',
  },
  {
    title: '7. Communication and Conduct',
    content:
      'Users must communicate respectfully and must not use RentBhutan to harass others, distribute misleading information, commit fraud, or share unlawful or inappropriate content.',
  },
  {
    title: '8. Prohibited Activities',
    content:
      'Users must not misuse the application, attempt unauthorised access, interfere with its operation, submit fraudulent listings, or use the platform for activities that violate applicable laws.',
  },
  {
    title: '9. Application Availability',
    content:
      'RentBhutan is under development. Features may change, become temporarily unavailable, or contain errors during development and testing. We do not guarantee uninterrupted availability of the application.',
  },
  {
    title: '10. Limitation of Responsibility',
    content:
      'RentBhutan is intended to facilitate connections between tenants and landlords. Users are responsible for independently checking property information and making their own rental decisions. The application does not itself guarantee the accuracy of user-submitted listings or the outcome of rental arrangements.',
  },
  {
    title: '11. Changes to These Terms',
    content:
      'These Terms & Conditions may be updated as the application develops. Users should review the latest version made available within RentBhutan.',
  },
  {
    title: '12. Contact Information',
    content:
      'Official contact and customer support details have not yet been configured for this development version of RentBhutan.',
  },
];

export default function TermsConditionsScreen() {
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

        <Text style={styles.headerTitle}>Terms & Conditions</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="document-text-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.introTitle}>Terms of Use</Text>

          <Text style={styles.introDescription}>
            Please read these terms before using RentBhutan.
          </Text>
        </View>

        {/* Development notice */}
        <View style={styles.noticeCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.primary}
          />

          <Text style={styles.noticeText}>
            RentBhutan is currently under development. These terms
            are a preliminary application-use draft and should be
            reviewed before public release.
          </Text>
        </View>

        {/* Terms sections */}
        {TERMS_SECTIONS.map((section, index) => (
          <View style={styles.termsSection} key={index}>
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
            © 2026 RentBhutan. All rights reserved.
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
    fontSize: 18,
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
  termsSection: {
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
