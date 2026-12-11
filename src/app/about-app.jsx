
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

const FEATURES = [
  {
    icon: 'search-outline',
    title: 'Find Rental Properties',
    description:
      'Browse rental properties and explore available places in Bhutan.',
  },
  {
    icon: 'heart-outline',
    title: 'Save Your Favourite Properties',
    description:
      'Keep track of properties you are interested in.',
  },
  {
    icon: 'chatbubbles-outline',
    title: 'Direct Communication',
    description:
      'Connect with tenants and landlords through in-app conversations.',
  },
  {
    icon: 'home-outline',
    title: 'Property Management',
    description:
      'Allow landlords to add and manage their rental listings.',
  },
  {
    icon: 'notifications-outline',
    title: 'Stay Updated',
    description:
      'View important updates and notifications within the app.',
  },
];

export default function AboutAppScreen() {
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

        <Text style={styles.headerTitle}>About App</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* App identity */}
        <View style={styles.appIdentity}>
          <View style={styles.logoContainer}>
            <Ionicons
              name="home"
              size={43}
              color={COLORS.white}
            />
          </View>

          <Text style={styles.appName}>RentBhutan</Text>

          <Text style={styles.tagline}>
            Find a place. Feel at home.
          </Text>

          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>Version 1.0.0</Text>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About RentBhutan</Text>

          <Text style={styles.bodyText}>
            RentBhutan is a rental property mobile application designed
            for the Bhutanese community. It aims to make finding and
            managing rental properties easier by bringing tenants and
            landlords together in one platform.
          </Text>

          <Text style={styles.bodyText}>
            Tenants can explore properties, save their favourites,
            and communicate with landlords. Landlords can manage
            their property listings and communicate with interested
            tenants.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Main Features</Text>

          <View style={styles.featuresCard}>
            {FEATURES.map((feature, index) => (
              <View key={index}>
                <View style={styles.featureRow}>
                  <View style={styles.featureIcon}>
                    <Ionicons
                      name={feature.icon}
                      size={22}
                      color={COLORS.primary}
                    />
                  </View>

                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>
                      {feature.title}
                    </Text>

                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>
                  </View>
                </View>

                {index !== FEATURES.length - 1 && (
                  <View style={styles.separator} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* App details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Application Details</Text>

          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Application Name</Text>
              <Text style={styles.detailValue}>RentBhutan</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Version</Text>
              <Text style={styles.detailValue}>1.0.0</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Platform</Text>
              <Text style={styles.detailValue}>Android</Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Region</Text>
              <Text style={styles.detailValue}>Bhutan</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons
            name="heart"
            size={15}
            color={COLORS.primary}
          />

          <Text style={styles.footerText}>
            Made for the Bhutanese community.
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
  appIdentity: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
  },
  logoContainer: {
    width: 85,
    height: 85,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  appName: {
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  versionBadge: {
    backgroundColor: COLORS.secondaryLight,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 15,
    marginTop: 13,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 13,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.textSecondary,
    marginBottom: 12,
    textAlign: 'justify',
  },
  featuresCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 14,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 13,
  },
  featureIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  detailsCard: {
    backgroundColor: COLORS.backgroundLight,
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  detailRow: {
    minHeight: 49,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  detailLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 10,
    gap: 7,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  copyright: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
});
