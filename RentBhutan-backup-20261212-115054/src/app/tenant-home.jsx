import React, { useMemo } from 'react';
import BottomNavigation from '../components/BottomNavigation';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProperties } from '../context/PropertiesContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { COLORS } from '../constants/colors';

export default function TenantHomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { properties } = useProperties();
  const { toggleSaved, isSaved } = useSavedProperties();

  const search = String(params.search || '').toLowerCase();
  const type = String(params.type || 'All');
  const minPrice = Number(params.minPrice || 0);
  const maxPrice = Number(params.maxPrice || 0);
  const bedrooms = Number(params.bedrooms || 0);
  const bathrooms = Number(params.bathrooms || 0);
  const furnished = String(params.furnished || params.furniture || 'Any');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (property.available === false) return false;

      const matchesSearch =
        !search ||
        property.title.toLowerCase().includes(search) ||
        property.location.toLowerCase().includes(search);

      const matchesType = type === 'All' || property.type === type;
      const matchesMin = !minPrice || property.price >= minPrice;
      const matchesMax = !maxPrice || property.price <= maxPrice;
      const matchesBedrooms =
        !bedrooms || property.bedrooms >= bedrooms;
      const matchesBathrooms =
        !bathrooms || property.bathrooms >= bathrooms;
      const matchesFurniture =
        furnished === 'Any' ||
        (furnished === 'Furnished' && property.furnished) ||
        (furnished === 'Unfurnished' && !property.furnished);

      return (
        matchesSearch &&
        matchesType &&
        matchesMin &&
        matchesMax &&
        matchesBedrooms &&
        matchesBathrooms &&
        matchesFurniture
      );
    });
  }, [
    properties,
    search,
    type,
    minPrice,
    maxPrice,
    bedrooms,
    bathrooms,
    furnished,
  ]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Find Your Next Home</Text>
            <Text style={styles.subtitle}>
              Explore rental properties in Bhutan
            </Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>R</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.searchBox}
          onPress={() => router.push('/search-filter')}
        >
          <Text style={styles.searchIcon}>⌕</Text>
          <Text style={styles.searchPlaceholder}>
            Search location, property...
          </Text>
          <Text style={styles.filterIcon}>☷</Text>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Properties</Text>
          <Text style={styles.resultCount}>
            {filteredProperties.length} found
          </Text>
        </View>

        {filteredProperties.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No properties found</Text>
            <Text style={styles.emptyText}>
              Try changing your search or filters.
            </Text>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => router.replace('/tenant-home')}
            >
              <Text style={styles.clearText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredProperties.map((property) => (
            <View style={styles.card} key={property.id}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() =>
                  router.push({
                    pathname: '/property-details',
                    params: { id: String(property.id) },
                  })
                }
              >
                {property.imageUri ? (
                  <Image
                    source={{ uri: property.imageUri }}
                    style={styles.propertyImage}
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.placeholderText}>Property Image</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.heart}
                onPress={() => toggleSaved(property.id)}
              >
                <Text style={styles.heartText}>
                  {isSaved(property.id) ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text style={styles.propertyTitle} numberOfLines={1}>
                    {property.title}
                  </Text>
                  <Text style={styles.available}>Available</Text>
                </View>

                <Text style={styles.location}>{property.location}</Text>

                <Text style={styles.price}>
                  Nu. {Number(property.price).toLocaleString('en-IN')}
                  <Text style={styles.month}> / month</Text>
                </Text>

                <View style={styles.specs}>
                  <Text style={styles.spec}>
                    {property.bedrooms} Bedroom(s)
                  </Text>
                  <Text style={styles.spec}>
                    {property.bathrooms} Bathroom(s)
                  </Text>
                  <Text style={styles.spec}>{property.type}</Text>
                </View>

                <TouchableOpacity
                  style={styles.detailsButton}
                  onPress={() =>
                    router.push({
                      pathname: '/property-details',
                      params: { id: String(property.id) },
                    })
                  }
                >
                  <Text style={styles.detailsText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
      <BottomNavigation role="tenant" active="home" />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 26,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  welcome: { flexShrink: 1, fontSize: 22, lineHeight: 29, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { color: '#777777', marginTop: 5, fontSize: 13, lineHeight: 18 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#E5EDF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 18 },
  searchBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    minHeight: 54,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E3E7ED',
  },
  searchIcon: { fontSize: 23, color: COLORS.primary, marginRight: 10 },
  searchPlaceholder: { flex: 1, flexShrink: 1, color: '#888888', fontSize: 14 },
  filterIcon: { fontSize: 22, color: COLORS.primary },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: { flexShrink: 1, fontSize: 18, lineHeight: 24, fontWeight: 'bold', color: '#222222' },
  resultCount: { color: '#777777', fontSize: 12, flexShrink: 0 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    marginBottom: 17,
    overflow: 'hidden',
    elevation: 2,
  },
  propertyImage: { width: '100%', aspectRatio: 1.65 },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1.65,
    backgroundColor: '#E8EEF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: { color: COLORS.primary, fontWeight: '600' },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartText: { color: '#D83B55', fontSize: 22 },
  cardBody: { padding: 15 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  propertyTitle: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: 'bold',
    color: '#222222',
  },
  available: {
    color: '#16834F',
    backgroundColor: '#E5F6ED',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
    fontSize: 10,
    overflow: 'hidden',
  },
  location: { color: '#777777', marginTop: 7, fontSize: 12 },
  price: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 17,
    marginTop: 10,
  },
  month: { color: '#888888', fontSize: 11, fontWeight: 'normal' },
  specs: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  spec: { color: '#666666', fontSize: 11 },
  detailsButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  detailsText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
  },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#333333' },
  emptyText: { color: '#777777', marginTop: 7, textAlign: 'center' },
  clearButton: {
    marginTop: 15,
    backgroundColor: COLORS.primary,
    padding: 11,
    borderRadius: 8,
  },
  clearText: { color: '#FFFFFF', fontWeight: 'bold' },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  activeNav: { color: COLORS.primary, fontWeight: 'bold', fontSize: 12 },
  navText: { color: '#777777', fontSize: 12 },
});