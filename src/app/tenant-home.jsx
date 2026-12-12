<<<<<<< HEAD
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

=======
import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import BottomNavigation from '../components/BottomNavigation';
import { useProperties, DZONGKHAGS, parsePropertyLocation } from '../context/PropertiesContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { COLORS } from '../constants/colors';

const LOCATION_STORAGE_KEY = '@rentbhutan/tenant-dzongkhag';
const CATEGORIES = ['All', 'Apartment', 'House', 'Room'];

>>>>>>> origin/local-rentbhutan
export default function TenantHomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { properties } = useProperties();
  const { toggleSaved, isSaved } = useSavedProperties();

<<<<<<< HEAD
  const search = String(params.search || '').toLowerCase();
=======
  const [selectedDzongkhag, setSelectedDzongkhag] = useState('Thimphu');
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(LOCATION_STORAGE_KEY)
      .then((saved) => {
        if (active && saved && DZONGKHAGS.includes(saved)) {
          setSelectedDzongkhag(saved);
        }
      })
      .catch((error) => console.warn('Unable to load saved location:', error));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const routeLocation = String(params.dzongkhag || '');
    if (DZONGKHAGS.includes(routeLocation)) setSelectedDzongkhag(routeLocation);
  }, [params.dzongkhag]);

  const search = String(params.search || '').trim().toLowerCase();
>>>>>>> origin/local-rentbhutan
  const type = String(params.type || 'All');
  const minPrice = Number(params.minPrice || 0);
  const maxPrice = Number(params.maxPrice || 0);
  const bedrooms = Number(params.bedrooms || 0);
  const bathrooms = Number(params.bathrooms || 0);
  const furnished = String(params.furnished || params.furniture || 'Any');
<<<<<<< HEAD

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
=======
  const activeType = type !== 'All' ? type : selectedCategory;

  const filteredProperties = useMemo(() => properties.filter((property) => {
    if (property.available === false) return false;

    const address = parsePropertyLocation(property.location || '');
    const propertyDzongkhag = property.dzongkhag || address.dzongkhag;
    if (propertyDzongkhag.toLowerCase() !== selectedDzongkhag.toLowerCase()) return false;

    const matchesSearch = !search ||
      String(property.title || '').toLowerCase().includes(search) ||
      String(property.location || '').toLowerCase().includes(search) ||
      String(property.locality || address.locality).toLowerCase().includes(search);
    const matchesType = activeType === 'All' ||
      String(property.type || '').toLowerCase() === activeType.toLowerCase();
    const matchesMin = !minPrice || property.price >= minPrice;
    const matchesMax = !maxPrice || property.price <= maxPrice;
    const matchesBedrooms = !bedrooms || property.bedrooms >= bedrooms;
    const matchesBathrooms = !bathrooms || property.bathrooms >= bathrooms;
    const matchesFurniture = furnished === 'Any' ||
      (furnished === 'Furnished' && property.furnished) ||
      (furnished === 'Unfurnished' && !property.furnished);

    return matchesSearch && matchesType && matchesMin && matchesMax &&
      matchesBedrooms && matchesBathrooms && matchesFurniture;
  }), [properties, selectedDzongkhag, search, activeType, minPrice, maxPrice, bedrooms, bathrooms, furnished]);

  const chooseDzongkhag = async (dzongkhag) => {
    setSelectedDzongkhag(dzongkhag);
    setLocationModalVisible(false);
    try {
      await AsyncStorage.setItem(LOCATION_STORAGE_KEY, dzongkhag);
    } catch (error) {
      console.warn('Unable to save selected dzongkhag:', error);
    }
  };

  const openFilters = () => router.push({
    pathname: '/search-filter',
    params: { dzongkhag: selectedDzongkhag },
  });
>>>>>>> origin/local-rentbhutan

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
<<<<<<< HEAD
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
=======
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.locationHeader}>
            <TouchableOpacity
              style={styles.locationSelector}
              onPress={() => setLocationModalVisible(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel={`Current location ${selectedDzongkhag}. Change dzongkhag`}
            >
              <Ionicons name="location" size={19} color={COLORS.primary} />
              <View style={styles.locationTextGroup}>
                <Text style={styles.locationCaption}>CURRENT LOCATION</Text>
                <Text style={styles.locationName}>{selectedDzongkhag}</Text>
              </View>
              <Ionicons name="chevron-down" size={19} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatar}
              onPress={() => router.push({ pathname: '/profile', params: { role: 'tenant' } })}
            >
              <Text style={styles.avatarText}>R</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headingBlock}>
            <Text style={styles.welcome}>Find Place to Call home.</Text>
            <Text style={styles.subtitle}>Explore rental properties in {selectedDzongkhag}</Text>
          </View>

          <TouchableOpacity style={styles.searchBox} onPress={openFilters} activeOpacity={0.8}>
            <Ionicons name="search-outline" size={22} color={COLORS.primary} />
            <Text style={styles.searchPlaceholder}>Search properties, areas...</Text>
            <Ionicons name="options-outline" size={23} color={COLORS.primary} />
          </TouchableOpacity>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                style={[styles.categoryChip, activeType === category && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[styles.categoryText, activeType === category && styles.categoryTextActive]}>
                  {category === 'Apartment' ? 'Apartments' : category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Available Properties</Text>
              <Text style={styles.sectionSubtitle}>In {selectedDzongkhag}</Text>
            </View>
            <Text style={styles.resultCount}>{filteredProperties.length} found</Text>
          </View>

          {filteredProperties.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="home-outline" size={42} color={COLORS.secondary} />
              <Text style={styles.emptyTitle}>No properties found</Text>
              <Text style={styles.emptyText}>
                There are currently no available listings in {selectedDzongkhag}. Choose another dzongkhag or adjust your filters.
              </Text>
              <TouchableOpacity style={styles.clearButton} onPress={() => {
                setSelectedCategory('All');
                router.replace({ pathname: '/tenant-home', params: { dzongkhag: selectedDzongkhag } });
              }}>
                <Text style={styles.clearText}>Clear Filters</Text>
              </TouchableOpacity>
            </View>
          ) : filteredProperties.map((property) => (
            <View style={styles.card} key={String(property.id)}>
              <TouchableOpacity activeOpacity={0.9} onPress={() => router.push({ pathname: '/property-details', params: { id: String(property.id) } })}>
                {property.imageUri ? (
                  <Image source={{ uri: property.imageUri }} style={styles.propertyImage} />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Ionicons name="home-outline" size={40} color={COLORS.secondary} />
>>>>>>> origin/local-rentbhutan
                    <Text style={styles.placeholderText}>Property Image</Text>
                  </View>
                )}
              </TouchableOpacity>
<<<<<<< HEAD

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

=======
              <TouchableOpacity style={styles.heart} onPress={() => toggleSaved(property.id)}>
                <Ionicons name={isSaved(property.id) ? 'heart' : 'heart-outline'} size={25} color="#E43D59" />
              </TouchableOpacity>
              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text style={styles.propertyTitle} numberOfLines={1}>{property.title}</Text>
                  <Text style={styles.available}>Available</Text>
                </View>
                <Text style={styles.location}>
                  {property.dzongkhag || selectedDzongkhag}{property.locality ? `, ${property.locality}` : ''}
                </Text>
>>>>>>> origin/local-rentbhutan
                <Text style={styles.price}>
                  Nu. {Number(property.price).toLocaleString('en-IN')}
                  <Text style={styles.month}> / month</Text>
                </Text>
<<<<<<< HEAD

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
=======
                <View style={styles.specs}>
                  <Text style={styles.spec}>{property.bedrooms} Bedroom(s)</Text>
                  <Text style={styles.spec}>{property.bathrooms} Bathroom(s)</Text>
                  <Text style={styles.spec}>{property.type}</Text>
                </View>
                <TouchableOpacity style={styles.detailsButton} onPress={() => router.push({ pathname: '/property-details', params: { id: String(property.id) } })}>
>>>>>>> origin/local-rentbhutan
                  <Text style={styles.detailsText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
<<<<<<< HEAD
          ))
        )}
      </ScrollView>
      <BottomNavigation role="tenant" active="home" />
    </View>
=======
          ))}
        </ScrollView>
        <BottomNavigation role="tenant" active="home" />
      </View>

      <Modal visible={locationModalVisible} transparent animationType="slide" onRequestClose={() => setLocationModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.locationModal}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Choose Dzongkhag</Text>
                <Text style={styles.modalSubtitle}>Find rental homes in your selected area</Text>
              </View>
              <TouchableOpacity onPress={() => setLocationModalVisible(false)} style={styles.closeButton}>
                <Ionicons name="close" size={23} color={COLORS.text} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {DZONGKHAGS.map((dzongkhag) => {
                const selected = selectedDzongkhag === dzongkhag;
                return (
                  <TouchableOpacity key={dzongkhag} style={[styles.dzongkhagRow, selected && styles.dzongkhagRowSelected]} onPress={() => chooseDzongkhag(dzongkhag)}>
                    <Ionicons name="location-outline" size={19} color={selected ? COLORS.primary : COLORS.textSecondary} />
                    <Text style={[styles.dzongkhagText, selected && styles.dzongkhagTextSelected]}>{dzongkhag}</Text>
                    {selected && <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
>>>>>>> origin/local-rentbhutan
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  container: { flex: 1, backgroundColor: '#F7F8FA' },
<<<<<<< HEAD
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
=======
  content: { width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 17, paddingTop: 12, paddingBottom: 26 },
  locationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  locationSelector: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 7, paddingRight: 12 },
  locationTextGroup: { minWidth: 130 },
  locationCaption: { fontSize: 9, letterSpacing: 1, color: COLORS.textSecondary, fontWeight: '700' },
  locationName: { fontSize: 17, fontWeight: '700', color: COLORS.primary, marginTop: 2 },
  avatar: { width: 42, height: 42, borderRadius: 22, backgroundColor: '#E5EDF8', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 18 },
  headingBlock: { marginBottom: 17 },
  welcome: { fontSize: 23, lineHeight: 30, fontWeight: 'bold', color: COLORS.primary },
  subtitle: { color: '#777777', marginTop: 4, fontSize: 13, lineHeight: 18 },
  searchBox: { backgroundColor: '#FFFFFF', borderRadius: 12, minHeight: 55, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 16, borderWidth: 1, borderColor: '#E3E7ED' },
  searchPlaceholder: { flex: 1, color: '#888888', fontSize: 14 },
  categoryList: { gap: 9, paddingBottom: 20 },
  categoryChip: { borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white, paddingHorizontal: 17, paddingVertical: 9, borderRadius: 22 },
  categoryChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600' },
  categoryTextActive: { color: COLORS.white },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle: { fontSize: 18, lineHeight: 24, fontWeight: 'bold', color: '#222222' },
  sectionSubtitle: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  resultCount: { color: '#777777', fontSize: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 13, marginBottom: 17, overflow: 'hidden', elevation: 2 },
  propertyImage: { width: '100%', aspectRatio: 1.65 },
  imagePlaceholder: { width: '100%', aspectRatio: 1.65, backgroundColor: '#E8EEF6', justifyContent: 'center', alignItems: 'center', gap: 6 },
  placeholderText: { color: COLORS.primary, fontWeight: '600' },
  heart: { position: 'absolute', top: 12, right: 12, backgroundColor: '#FFFFFF', borderRadius: 20, width: 39, height: 39, justifyContent: 'center', alignItems: 'center' },
  cardBody: { padding: 15 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  propertyTitle: { flex: 1, fontSize: 16, lineHeight: 22, fontWeight: 'bold', color: '#222222' },
  available: { color: '#16834F', backgroundColor: '#E5F6ED', paddingHorizontal: 9, paddingVertical: 6, borderRadius: 12, fontSize: 11, overflow: 'hidden' },
  location: { color: '#777777', marginTop: 8, fontSize: 13 },
  price: { color: COLORS.primary, fontWeight: 'bold', fontSize: 19, marginTop: 10 },
  month: { color: '#888888', fontSize: 12, fontWeight: 'normal' },
  specs: { flexDirection: 'row', flexWrap: 'wrap', gap: 13, marginTop: 12 },
  spec: { color: '#666666', fontSize: 12 },
  detailsButton: { backgroundColor: COLORS.primary, borderRadius: 9, minHeight: 48, paddingHorizontal: 14, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  detailsText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  empty: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 25, alignItems: 'center' },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#333333', marginTop: 10 },
  emptyText: { color: '#777777', marginTop: 7, textAlign: 'center', lineHeight: 19 },
  clearButton: { marginTop: 15, backgroundColor: COLORS.primary, padding: 11, borderRadius: 8 },
  clearText: { color: '#FFFFFF', fontWeight: 'bold' },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.42)' },
  locationModal: { maxHeight: '82%', backgroundColor: COLORS.white, borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 25 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 15 },
  modalTitle: { fontSize: 19, fontWeight: '700', color: COLORS.text },
  modalSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  closeButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.backgroundLight, alignItems: 'center', justifyContent: 'center' },
  dzongkhagRow: { minHeight: 49, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 11, borderBottomWidth: 1, borderBottomColor: '#F0F1F3' },
  dzongkhagRowSelected: { backgroundColor: COLORS.secondaryLight, borderRadius: 9, borderBottomColor: 'transparent' },
  dzongkhagText: { flex: 1, color: COLORS.text, fontSize: 14 },
  dzongkhagTextSelected: { color: COLORS.primary, fontWeight: '700' },
});
>>>>>>> origin/local-rentbhutan
