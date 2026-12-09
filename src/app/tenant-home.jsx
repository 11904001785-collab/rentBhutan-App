import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { PROPERTIES } from '../data/properties';
import { useSavedProperties } from '../context/SavedPropertiesContext';

const filters = ['All', 'Apartment', 'House', 'Room'];

export default function TenantHome() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [search, setSearch] = useState(String(params.search || ''));
  const [selectedFilter, setSelectedFilter] = useState(String(params.type || 'All'));

  useEffect(() => {
    setSearch(String(params.search || ''));
    setSelectedFilter(String(params.type || 'All'));
  }, [params.search, params.type]);

  const { toggleSaved, isSaved } = useSavedProperties();

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      const searchTerm = search.trim().toLowerCase();
      const matchesSearch =
        !searchTerm ||
        property.title.toLowerCase().includes(searchTerm) ||
        property.location.toLowerCase().includes(searchTerm);

      const matchesType =
        selectedFilter === 'All' || property.type === selectedFilter;

      const minPrice = Math.max(0, Number(params.minPrice ?? 0));
      const maxPrice = Math.max(0, Number(params.maxPrice ?? 100100));
      const bedrooms = String(params.bedrooms || 'Any');
      const bathrooms = String(params.bathrooms || 'Any');
      const furniture = String(params.furniture || 'Any');

      const matchesPrice =
        property.price >= minPrice && property.price <= maxPrice;

      const matchesBedrooms =
        bedrooms === 'Any' ||
        (bedrooms === '4+'
          ? property.bedrooms >= 4
          : property.bedrooms === Number(bedrooms));

      const matchesBathrooms =
        bathrooms === 'Any' || property.bathrooms === Number(bathrooms);

      const matchesFurniture =
        furniture === 'Any' ||
        (furniture === 'Furnished' && property.furnished) ||
        (furniture === 'Unfurnished' && !property.furnished);

      return (
        matchesSearch &&
        matchesType &&
        matchesPrice &&
        matchesBedrooms &&
        matchesBathrooms &&
        matchesFurniture
      );
    });
  }, [search, selectedFilter, params]);

  const formatPrice = (price) => `Nu. ${price.toLocaleString('en-IN')}`;

  const openProperty = (property) => {
    router.push({
      pathname: '/property-details',
      params: { id: property.id },
    });
  };

  const openFilters = () => {
    router.push({
      pathname: '/search-filter',
      params: {
        search,
        type: selectedFilter,
        minPrice: String(params.minPrice || '0'),
        maxPrice: String(params.maxPrice || '100100'),
        bedrooms: String(params.bedrooms || 'Any'),
        bathrooms: String(params.bathrooms || 'Any'),
        furniture: String(params.furniture || 'Any'),
      },
    });
  };

  const renderProperty = ({ item }) => {
    const saved = isSaved(item.id);

    return (
      <TouchableOpacity
        style={styles.propertyCard}
        onPress={() => openProperty(item)}
        activeOpacity={0.85}
      >
        <View style={styles.propertyImage}>
          <Ionicons name="home-outline" size={48} color="#5B84B1" />
          <Text style={styles.listedLabel}>{item.listed}</Text>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => toggleSaved(item.id)}
          >
            <Ionicons
              name={saved ? 'heart' : 'heart-outline'}
              size={22}
              color={saved ? '#E05252' : '#2B5B9E'}
            />
          </TouchableOpacity>
          <View style={styles.availableBadge}>
            <Text style={styles.availableText}>Available</Text>
          </View>
        </View>

        <View style={styles.propertyDetails}>
          <Text style={styles.propertyTitle}>{item.title}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={15} color="#6B7280" />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
          <View style={styles.amenitiesRow}>
            <Text style={styles.amenityText}>
              <Ionicons name="bed-outline" size={14} /> {item.bedrooms} Beds
            </Text>
            <Text style={styles.amenityText}>
              <Ionicons name="water-outline" size={14} /> {item.bathrooms} Baths
            </Text>
            <Text style={styles.amenityText}>
              <Ionicons name="flash-outline" size={14} /> Electricity
            </Text>
          </View>
          <Text style={styles.price}>
            {formatPrice(item.price)}
            <Text style={styles.perMonth}> / month</Text>
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View>
            <View style={styles.locationHeader}>
              <Ionicons name="location" size={16} color="#2B5B9E" />
              <Text style={styles.currentLocation}>Thimphu, Bhutan</Text>
              <Ionicons name="chevron-down" size={15} color="#2B5B9E" />
            </View>
            <Text style={styles.greeting}>Find Place to Call Home.</Text>
            <Text style={styles.headerSubtitle}>Discover a place that suits you.</Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => Alert.alert('Notifications', 'Notifications will be added in a later stage.')}
          >
            <Ionicons name="notifications-outline" size={24} color="#2B5B9E" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={21} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search properties, areas..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          <TouchableOpacity onPress={openFilters} accessibilityLabel="Open search filters">
            <Ionicons name="options-outline" size={23} color="#2B5B9E" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Property Categories</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterButton, selectedFilter === filter && styles.activeFilter]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[styles.filterText, selectedFilter === filter && styles.activeFilterText]}>
                {filter === 'Apartment' ? 'Apartments' : filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Rentals</Text>
          <TouchableOpacity onPress={() => {
            setSelectedFilter('All');
            setSearch('');
          }}>
            <Text style={styles.sectionLink}>See all</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.resultCount}>{filteredProperties.length} properties found</Text>

        {filteredProperties.length > 0 ? (
          <FlatList
            data={filteredProperties}
            renderItem={renderProperty}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.propertyList}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={42} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No properties found</Text>
            <Text style={styles.emptyText}>Try changing your search or filters.</Text>
            <TouchableOpacity
              style={styles.resetFiltersButton}
              onPress={() => router.push('/search-filter')}
            >
              <Text style={styles.resetFiltersText}>Adjust filters</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home" size={22} color="#2B5B9E" />
          <Text style={styles.activeTabText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/saved-properties')}>
          <Ionicons name="heart-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Saved</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => Alert.alert('Chat', 'Chat functionality will be built in a later stage.')}
        >
          <Ionicons name="chatbubble-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => Alert.alert('Profile', 'Profile functionality will be built in a later stage.')}
        >
          <Ionicons name="person-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  locationHeader: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  currentLocation: { color: '#2B5B9E', fontWeight: '600', fontSize: 13 },
  greeting: { fontSize: 23, fontWeight: 'bold', color: '#1A1A1A', marginTop: 10 },
  headerSubtitle: { color: '#6B7280', fontSize: 13, marginTop: 5 },
  notificationButton: {
    width: 43, height: 43, borderRadius: 13, backgroundColor: '#EEF3FA',
    alignItems: 'center', justifyContent: 'center',
  },
  searchContainer: {
    height: 52, backgroundColor: '#F2F3F5', borderRadius: 12,
    marginHorizontal: 20, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center',
  },
  searchInput: { flex: 1, marginHorizontal: 10, color: '#1A1A1A', fontSize: 14 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginHorizontal: 20, marginTop: 25, marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#1A1A1A' },
  sectionLink: { color: '#2B5B9E', fontSize: 13, fontWeight: '600' },
  resultCount: { color: '#6B7280', fontSize: 12, marginHorizontal: 20, marginBottom: 12 },
  filterList: { paddingHorizontal: 20, gap: 9 },
  filterButton: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 22, backgroundColor: '#F2F3F5' },
  activeFilter: { backgroundColor: '#2B5B9E' },
  filterText: { fontSize: 13, color: '#555555' },
  activeFilterText: { color: '#FFFFFF', fontWeight: '600' },
  propertyList: { paddingHorizontal: 20, paddingBottom: 20 },
  propertyCard: {
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB',
    borderRadius: 15, marginBottom: 16, overflow: 'hidden',
  },
  propertyImage: {
    height: 155, backgroundColor: '#EAF0F8', alignItems: 'center', justifyContent: 'center',
  },
  listedLabel: {
    position: 'absolute', top: 12, left: 12, color: '#FFFFFF',
    backgroundColor: '#2B5B9E', paddingHorizontal: 9, paddingVertical: 5,
    borderRadius: 6, fontSize: 10,
  },
  saveButton: {
    position: 'absolute', top: 10, right: 10, width: 37, height: 37,
    borderRadius: 20, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center',
  },
  availableBadge: {
    position: 'absolute', bottom: 10, left: 12, backgroundColor: '#E8EEF7',
    paddingHorizontal: 11, paddingVertical: 5, borderRadius: 15,
  },
  availableText: { color: '#2B5B9E', fontSize: 11, fontWeight: 'bold' },
  propertyDetails: { padding: 14 },
  propertyTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 4 },
  locationText: { fontSize: 12, color: '#6B7280' },
  amenitiesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 13, marginTop: 12 },
  amenityText: { fontSize: 11, color: '#6B7280' },
  price: { fontSize: 18, fontWeight: 'bold', color: '#2B5B9E', marginTop: 13 },
  perMonth: { fontSize: 12, color: '#6B7280', fontWeight: 'normal' },
  emptyContainer: { alignItems: 'center', paddingHorizontal: 25, paddingVertical: 45 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#333333', marginTop: 12 },
  emptyText: { color: '#777777', fontSize: 13, marginTop: 5, textAlign: 'center' },
  resetFiltersButton: {
    marginTop: 16, backgroundColor: '#2B5B9E', paddingHorizontal: 18,
    paddingVertical: 10, borderRadius: 10,
  },
  resetFiltersText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  bottomBar: {
    height: 65, flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF', justifyContent: 'space-around', alignItems: 'center',
  },
  tabItem: { alignItems: 'center', justifyContent: 'center', gap: 3 },
  activeTabText: { color: '#2B5B9E', fontSize: 11, fontWeight: '600' },
  tabText: { color: '#777777', fontSize: 11 },
});
