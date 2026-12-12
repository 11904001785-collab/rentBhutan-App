
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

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

const TENANT_FAQS = [
  {
    question: 'How can I find a rental property?',
    answer:
      'Open the Home or Explore screen to browse available properties. You can search by location and use filters to narrow down properties based on your preferences.',
  },
  {
    question: 'How can I save a property?',
    answer:
      'Tap the heart icon on a property card or its details page. You can access your saved properties from the Saved Properties section.',
  },
  {
    question: 'How can I contact a landlord?',
    answer:
      'Open a property and use the Chat with Landlord option to start a conversation about that property.',
  },
  {
    question: 'Where can I see my conversations?',
    answer:
      'Open the Chat section from the bottom navigation bar to view your conversations and messages.',
  },
  {
    question: 'How do I update my profile?',
    answer:
      'Go to Profile and select Edit Profile. You can update your personal information from there.',
  },
];

const LANDLORD_FAQS = [
  {
    question: 'How can I add a rental property?',
    answer:
      'Open My Properties or the Add Property option from your landlord dashboard. Enter the property information and save the listing.',
  },
  {
    question: 'How can I manage my properties?',
    answer:
      'Open My Properties to view your listings. You can manage the available property actions from each listing.',
  },
  {
    question: 'How can I communicate with tenants?',
    answer:
      'Open the Chat section to view conversations and communicate with tenants who contact you about properties.',
  },
  {
    question: 'Where can I check notifications?',
    answer:
      'Tap the notification bell or open the Notifications section to view updates related to your account and properties.',
  },
  {
    question: 'How do I update my profile?',
    answer:
      'Go to Profile and select Edit Profile. You can update your personal information from there.',
  },
];

export default function HelpSupportScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const role = params.role === 'landlord' ? 'landlord' : 'tenant';
  const faqs = role === 'landlord' ? LANDLORD_FAQS : TENANT_FAQS;

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedIndex((current) => current === index ? null : index);
  };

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

        <Text style={styles.headerTitle}>Help & Support</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introduction */}
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <Ionicons
              name="help-buoy-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.introTitle}>How can we help you?</Text>

          <Text style={styles.introDescription}>
            Find answers to common questions about using RentBhutan.
          </Text>
        </View>

        {/* FAQ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Frequently Asked Questions
          </Text>
          <Text style={styles.roleLabel}>
            {role === 'landlord' ? 'Landlord' : 'Tenant'}
          </Text>
        </View>

        <View style={styles.faqCard}>
          {faqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <View key={index}>
                <TouchableOpacity
                  style={styles.questionRow}
                  activeOpacity={0.7}
                  onPress={() => toggleFAQ(index)}
                >
                  <Text style={styles.questionText}>
                    {faq.question}
                  </Text>

                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.answerContainer}>
                    <Text style={styles.answerText}>
                      {faq.answer}
                    </Text>
                  </View>
                )}

                {index !== faqs.length - 1 && (
                  <View style={styles.separator} />
                )}
              </View>
            );
          })}
        </View>

        {/* Support information */}
        <View style={styles.supportCard}>
          <View style={styles.supportIcon}>
            <Ionicons
              name="headset-outline"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.supportTitle}>Still need help?</Text>

          <Text style={styles.supportDescription}>
            More customer support options will be available when the
            RentBhutan backend and support service are configured.
          </Text>

          <View style={styles.supportStatus}>
            <Ionicons
              name="information-circle-outline"
              size={17}
              color={COLORS.primary}
            />
            <Text style={styles.supportStatusText}>
              Support contact details are not configured yet.
            </Text>
          </View>
        </View>

        <Text style={styles.footerText}>
          RentBhutan · Find a place. Feel at home.
        </Text>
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
    marginBottom: 28,
  },
  introIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  introTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  introDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  roleLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    backgroundColor: COLORS.secondaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  faqCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  questionRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  questionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
    color: COLORS.text,
  },
  answerContainer: {
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 9,
    padding: 12,
    marginBottom: 13,
  },
  answerText: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  supportCard: {
    alignItems: 'center',
    backgroundColor: COLORS.backgroundLight,
    borderRadius: 14,
    padding: 20,
  },
  supportIcon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  supportTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  supportDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  supportStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 8,
    padding: 10,
    marginTop: 15,
    gap: 7,
  },
  supportStatusText: {
    flex: 1,
    fontSize: 11,
    color: COLORS.primaryDark,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 25,
  },
});
