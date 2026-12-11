import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProperties } from '../context/PropertiesContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { COLORS } from '../constants/colors';

export default function PropertyDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getProperty } = useProperties();
  const { isSaved, toggleSaved } = useSavedProperties();

  const property = getProperty(id);

  if (!property) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'bottom', 'left']}>
        <View style={styles.center}>
          <Text style={styles.notFound}>Property not found</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.replace('/tenant-home')}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const available = property.available !== false;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'bottom', 'left']}>
      <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>‹  Back</Text>
        </TouchableOpacity>

        {property.imageUri ? (
          <Image source={{ uri: property.imageUri }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>Property Image</Text>
          </View>
        )}

        <View style={styles.titleRow}>
          <Text style={styles.title}>{property.title}</Text>
          <TouchableOpacity onPress={() => toggleSaved(property.id)}>
            <Text style={styles.heart}>
              {isSaved(property.id) ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.location}>{property.location}</Text>

        <Text style={styles.price}>
          Nu. {Number(property.price).toLocaleString('en-IN')}
          <Text style={styles.month}> / month</Text>
        </Text>

        <View
          style={[
            styles.status,
            available ? styles.available : styles.unavailable,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: available ? '#16834F' : '#B36B00' },
            ]}
          >
            {available ? 'Available for Rent' : 'Currently Unavailable'}
          </Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{property.bedrooms}</Text>
            <Text style={styles.statLabel}>Bedrooms</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{property.bathrooms}</Text>
            <Text style={styles.statLabel}>Bathrooms</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{property.type}</Text>
            <Text style={styles.statLabel}>Type</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {property.description || 'No description provided.'}
        </Text>

        <Text style={styles.sectionTitle}>Facilities</Text>
        {(property.facilities || []).length > 0 ? (
          <View style={styles.tagContainer}>
            {property.facilities.map((item) => (
              <Text key={item} style={styles.tag}>{item}</Text>
            ))}
          </View>
        ) : (
          <Text style={styles.description}>No facilities listed.</Text>
        )}

        <Text style={styles.sectionTitle}>Amenities</Text>
        {(property.amenities || []).length > 0 ? (
          <View style={styles.tagContainer}>
            {property.amenities.map((item) => (
              <Text key={item} style={styles.tag}>{item}</Text>
            ))}
          </View>
        ) : (
          <Text style={styles.description}>No amenities listed.</Text>
        )}

        <Text style={styles.sectionTitle}>Landlord Information</Text>
        <View style={styles.landlordCard}>
          <View style={styles.landlordAvatar}>
            <Text style={styles.avatarText}>
              {(property.landlord || 'L').charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.landlordName}>
              {property.landlord || 'Landlord'}
            </Text>
            <Text style={styles.landlordCaption}>Property Owner</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, !available && styles.disabledButton]}
          disabled={!available}
          onPress={() =>
            Alert.alert(
              'Contact Landlord',
              'Chat and messaging will be connected in a later stage.'
            )
          }
        >
          <Text style={styles.buttonText}>
            {available ? 'Contact Landlord' : 'Property Unavailable'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 18, paddingTop: 16, paddingBottom: 32 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  notFound: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  back: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  image: { width: '100%', aspectRatio: 1.45, borderRadius: 13 },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1.45,
    backgroundColor: '#E8EEF6',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: { color: COLORS.primary, fontWeight: '600' },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },
  title: { flex: 1, fontSize: 21, fontWeight: 'bold', color: '#222222' },
  heart: { color: '#D83B55', fontSize: 29, paddingLeft: 10 },
  location: { color: '#777777', marginTop: 7 },
  price: {
    color: COLORS.primary,
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 12,
  },
  month: { color: '#888888', fontSize: 12, fontWeight: 'normal' },
  status: {
    alignSelf: 'flex-start',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 12,
  },
  available: { backgroundColor: '#E5F6ED' },
  unavailable: { backgroundColor: '#FFF0D9' },
  statusText: { fontSize: 12, fontWeight: '600' },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F4F6F9',
    padding: 17,
    borderRadius: 12,
    marginTop: 20,
  },
  stat: { alignItems: 'center' },
  statNumber: { color: COLORS.primary, fontWeight: 'bold', fontSize: 15 },
  statLabel: { color: '#777777', fontSize: 11, marginTop: 5 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 23,
    marginBottom: 10,
  },
  description: { color: '#666666', lineHeight: 21, fontSize: 13 },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: '#EEF3FA',
    color: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    fontSize: 12,
  },
  landlordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F9',
    padding: 14,
    borderRadius: 12,
  },
  landlordAvatar: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#DCE7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { color: COLORS.primary, fontSize: 18, fontWeight: 'bold' },
  landlordName: { color: '#222222', fontWeight: 'bold' },
  landlordCaption: { color: '#777777', fontSize: 11, marginTop: 4 },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: { backgroundColor: '#999999' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
});