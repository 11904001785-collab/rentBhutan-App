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
import { useLocalSearchParams, useRouter } from 'expo-router';

import { PROPERTIES } from '../data/properties';
import { useSavedProperties } from '../context/SavedPropertiesContext';

export default function PropertyDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const property = PROPERTIES.find((item) => item.id === id);

  const { toggleSaved, isSaved } = useSavedProperties();

  if (!property) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Property not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const saved = isSaved(property.id);

  const formatPrice = (price) => `Nu. ${price.toLocaleString('en-IN')}`;

  const handleChat = () => {
    Alert.alert(
      'Contact Landlord',
      `You are interested in ${property.title}. Chat functionality will be connected in the next development stage.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
          </TouchableOpacity>

          <Ionicons name="home-outline" size={75} color="#5B84B1" />

          <TouchableOpacity
            style={[styles.heroButton, styles.favoriteButton]}
            onPress={() => toggleSaved(property.id)}
          >
            <Ionicons
              name={saved ? 'heart' : 'heart-outline'}
              size={23}
              color={saved ? '#E05252' : '#2B5B9E'}
            />
          </TouchableOpacity>

          <View style={styles.availableBadge}>
            <Text style={styles.availableText}>Available</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{property.title}</Text>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={17} color="#6B7280" />
            <Text style={styles.locationText}>{property.location}</Text>
          </View>

          <Text style={styles.price}>
            {formatPrice(property.price)}
            <Text style={styles.perMonth}> / month</Text>
          </Text>

          <View style={styles.specifications}>
            <View style={styles.specItem}>
              <Ionicons name="bed-outline" size={22} color="#2B5B9E" />
              <Text style={styles.specValue}>{property.bedrooms} Beds</Text>
            </View>

            <View style={styles.specItem}>
              <Ionicons name="water-outline" size={22} color="#2B5B9E" />
              <Text style={styles.specValue}>{property.bathrooms} Baths</Text>
            </View>

            <View style={styles.specItem}>
              <Ionicons name="flash-outline" size={22} color="#2B5B9E" />
              <Text style={styles.specValue}>24/7 Water</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{property.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Facilities</Text>

            <View style={styles.facilitiesRow}>
              {property.facilities.map((facility) => (
                <View key={facility} style={styles.facilityTag}>
                  <Text style={styles.facilityText}>{facility}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Amenities</Text>

            {property.amenities.map((amenity) => (
              <View key={amenity} style={styles.amenityRow}>
                <Ionicons
                  name="checkmark-circle"
                  size={17}
                  color="#2B5B9E"
                />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>

          <View style={styles.landlordCard}>
            <View style={styles.landlordAvatar}>
              <Ionicons name="person" size={25} color="#2B5B9E" />
            </View>

            <View>
              <Text style={styles.landlordLabel}>Property owner</Text>
              <Text style={styles.landlordName}>{property.landlord}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.chatButton} onPress={handleChat}>
          <Ionicons name="chatbubble-outline" size={19} color="#FFFFFF" />
          <Text style={styles.chatButtonText}>Chat with Landlord</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  hero: {
    height: 260,
    backgroundColor: '#EAF0F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: { left: undefined, right: 16 },
  availableBadge: {
    position: 'absolute',
    bottom: 15,
    left: 16,
    backgroundColor: '#78D672',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  availableText: { color: '#173B17', fontSize: 12, fontWeight: 'bold' },
  content: { padding: 20, paddingBottom: 30 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A' },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 9,
  },
  locationText: { color: '#6B7280', fontSize: 13 },
  price: {
    color: '#2B5B9E',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 15,
  },
  perMonth: { color: '#6B7280', fontSize: 13, fontWeight: 'normal' },
  specifications: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F2F3F5',
    padding: 16,
    borderRadius: 12,
    marginTop: 22,
  },
  specItem: { alignItems: 'center', gap: 7 },
  specValue: { fontSize: 11, color: '#555555' },
  section: { marginTop: 25 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  description: { fontSize: 13, color: '#6B7280', lineHeight: 21 },
  facilitiesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  facilityTag: {
    backgroundColor: '#EEF3FA',
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  facilityText: { fontSize: 12, color: '#2B5B9E', fontWeight: '600' },
  amenityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  amenityText: { fontSize: 13, color: '#555555' },
  landlordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: '#F2F3F5',
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
  },
  landlordAvatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#DCE8F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  landlordLabel: { fontSize: 11, color: '#6B7280' },
  landlordName: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: 'bold',
    marginTop: 4,
  },
  footer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  chatButton: {
    height: 52,
    backgroundColor: '#2B5B9E',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
  },
  chatButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  backButton: { padding: 18 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: '#6B7280', fontSize: 16 },
});