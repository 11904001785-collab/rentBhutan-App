import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const landlordProperties = [
  {
    id: '1',
    title: '2BHK Apartment',
    location: 'Babesa, Thimphu',
    price: 'Nu. 12,000',
    status: 'Available',
  },
  {
    id: '2',
    title: 'Family House',
    location: 'Changjiji, Thimphu',
    price: 'Nu. 18,000',
    status: 'Rented',
  },
];

export default function LandlordHome() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Landlord</Text>
            <Text style={styles.subtitle}>Manage your rental properties</Text>
          </View>

          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#2B5B9E" />
          </TouchableOpacity>
        </View>

        <View style={styles.welcomeCard}>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>Your Properties</Text>
            <Text style={styles.welcomeSubtitle}>
              Manage your listings in one place.
            </Text>
          </View>

          <Ionicons name="business-outline" size={48} color="#FFFFFF" />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="home-outline" size={24} color="#2B5B9E" />
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>Total Listings</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle-outline" size={24} color="#2B5B9E" />
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Available</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="key-outline" size={24} color="#2B5B9E" />
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Rented</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Properties</Text>

          <TouchableOpacity
            onPress={() =>
              Alert.alert('Add Property', 'The property form will be created next.')
            }
          >
            <Text style={styles.addText}>+ Add Property</Text>
          </TouchableOpacity>
        </View>

        {landlordProperties.map((property) => (
          <View key={property.id} style={styles.propertyCard}>
            <View style={styles.propertyImage}>
              <Ionicons name="home-outline" size={40} color="#5B84B1" />
            </View>

            <View style={styles.propertyDetails}>
              <View style={styles.propertyTitleRow}>
                <Text style={styles.propertyTitle}>{property.title}</Text>

                <View
                  style={[
                    styles.statusBadge,
                    property.status === 'Rented'
                      ? styles.rentedBadge
                      : styles.availableBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      property.status === 'Rented'
                        ? styles.rentedText
                        : styles.availableText,
                    ]}
                  >
                    {property.status}
                  </Text>
                </View>
              </View>

              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={14} color="#6B7280" />
                <Text style={styles.locationText}>{property.location}</Text>
              </View>

              <Text style={styles.price}>{property.price} / month</Text>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.manageButton}
                  onPress={() =>
                    Alert.alert('Manage Property', 'Property management will be added next.')
                  }
                >
                  <Text style={styles.manageButtonText}>Manage</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.moreButton}
                  onPress={() =>
                    Alert.alert('Property Options', 'More property options will be added later.')
                  }
                >
                  <Ionicons name="ellipsis-horizontal" size={22} color="#2B5B9E" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.bottomSpace} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="grid" size={22} color="#2B5B9E" />
          <Text style={styles.activeTabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Properties</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="chatbubble-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="person-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  notificationButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#EEF3FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeCard: {
    marginHorizontal: 20,
    backgroundColor: '#2B5B9E',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  welcomeTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  welcomeTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: '#EAF0F8',
    marginTop: 7,
    lineHeight: 19,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F2F3F5',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  addText: {
    color: '#2B5B9E',
    fontWeight: '600',
    fontSize: 13,
  },
  propertyCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    overflow: 'hidden',
  },
  propertyImage: {
    height: 125,
    backgroundColor: '#EAF0F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  propertyDetails: {
    padding: 14,
  },
  propertyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  propertyTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },
  availableBadge: {
    backgroundColor: '#EAF0F8',
  },
  rentedBadge: {
    backgroundColor: '#F2F3F5',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  availableText: {
    color: '#2B5B9E',
  },
  rentedText: {
    color: '#6B7280',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2B5B9E',
    marginTop: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 10,
  },
  manageButton: {
    flex: 1,
    height: 39,
    borderRadius: 8,
    backgroundColor: '#2B5B9E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  manageButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  moreButton: {
    width: 40,
    height: 39,
    borderWidth: 1,
    borderColor: '#DCE3ED',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSpace: {
    height: 20,
  },
  bottomBar: {
    height: 65,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  activeTabText: {
    color: '#2B5B9E',
    fontSize: 11,
    fontWeight: '600',
  },
  tabText: {
    color: '#777777',
    fontSize: 11,
  },
});