import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const properties = [
  {
    id: '1',
    title: 'Modern 2BHK Apartment',
    location: 'Babesa, Thimphu',
    price: 12000,
    bedrooms: 2,
    bathrooms: 1,
    type: 'Apartment',
  },
  {
    id: '2',
    title: 'Comfortable Family House',
    location: 'Changjiji, Thimphu',
    price: 18000,
    bedrooms: 3,
    bathrooms: 2,
    type: 'House',
  },
  {
    id: '3',
    title: 'Affordable Studio Room',
    location: 'Semtokha, Thimphu',
    price: 6500,
    bedrooms: 1,
    bathrooms: 1,
    type: 'Room',
  },
  {
    id: '4',
    title: 'Spacious Apartment',
    location: 'Hejo, Thimphu',
    price: 15000,
    bedrooms: 2,
    bathrooms: 2,
    type: 'Apartment',
  },
];

const filters = ['All', 'House', 'Apartment', 'Room'];

export default function TenantHome() {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        selectedFilter === 'All' || property.type === selectedFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, selectedFilter]);

  const formatPrice = (price) =>
    `Nu. ${price.toLocaleString('en-IN')}`;

  const renderProperty = ({ item }) => (
    <TouchableOpacity
      style={styles.propertyCard}
      onPress={() => {}}
      activeOpacity={0.8}
    >
      <View style={styles.propertyImage}>
        <Ionicons name="home-outline" size={45} color="#5B84B1" />
        <View style={styles.imageLabel}>
          <Text style={styles.imageLabelText}>{item.type}</Text>
        </View>
      </View>

      <View style={styles.propertyDetails}>
        <Text style={styles.propertyTitle}>{item.title}</Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={15} color="#6B7280" />
          <Text style={styles.locationText}>{item.location}</Text>
        </View>

        <View style={styles.propertyInfo}>
          <Text style={styles.infoText}>
            <Ionicons name="bed-outline" size={14} /> {item.bedrooms} Bedroom
          </Text>
          <Text style={styles.infoText}>
            <Ionicons name="water-outline" size={14} /> {item.bathrooms} Bathroom
          </Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <Text style={styles.perMonth}>/ month</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton}>
        <Ionicons name="heart-outline" size={21} color="#2B5B9E" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Tenant</Text>
            <Text style={styles.headerSubtitle}>Find your next home</Text>
          </View>

          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#2B5B9E" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={21} color="#6B7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search location or property"
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity>
            <Ionicons name="options-outline" size={22} color="#2B5B9E" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Locations</Text>
          <Text style={styles.sectionLink}>Explore</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.locationList}
        >
          {['Thimphu', 'Babesa', 'Semtokha', 'Hejo', 'Changjiji'].map(
            (location) => (
              <TouchableOpacity
                key={location}
                style={styles.locationChip}
                onPress={() => setSearch(location)}
              >
                <Ionicons name="location-outline" size={15} color="#2B5B9E" />
                <Text style={styles.locationChipText}>{location}</Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended Properties</Text>
          <Text style={styles.resultCount}>
            {filteredProperties.length} found
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilter,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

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
            <Ionicons name="search-outline" size={40} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No properties found</Text>
            <Text style={styles.emptyText}>
              Try another location or property type.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="home" size={22} color="#2B5B9E" />
          <Text style={styles.activeTabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="heart-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Saved</Text>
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
  headerSubtitle: {
    color: '#6B7280',
    fontSize: 14,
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
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E05252',
  },
  searchContainer: {
    height: 52,
    backgroundColor: '#F2F3F5',
    borderRadius: 12,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 10,
    color: '#1A1A1A',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  sectionLink: {
    color: '#2B5B9E',
    fontSize: 13,
    fontWeight: '600',
  },
  resultCount: {
    color: '#6B7280',
    fontSize: 12,
  },
  locationList: {
    paddingHorizontal: 20,
    gap: 9,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF3FA',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 5,
  },
  locationChipText: {
    color: '#2B5B9E',
    fontSize: 12,
    fontWeight: '600',
  },
  filterList: {
    paddingHorizontal: 20,
    gap: 9,
  },
  filterButton: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#F2F3F5',
  },
  activeFilter: {
    backgroundColor: '#2B5B9E',
  },
  filterText: {
    fontSize: 13,
    color: '#555555',
  },
  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  propertyList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  propertyCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    marginBottom: 15,
    overflow: 'hidden',
  },
  propertyImage: {
    height: 145,
    backgroundColor: '#EAF0F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageLabel: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  imageLabelText: {
    color: '#2B5B9E',
    fontSize: 11,
    fontWeight: '600',
  },
  propertyDetails: {
    padding: 14,
  },
  propertyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    paddingRight: 35,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
  },
  propertyInfo: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 12,
  },
  infoText: {
    fontSize: 12,
    color: '#6B7280',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 13,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2B5B9E',
  },
  perMonth: {
    color: '#6B7280',
    fontSize: 12,
    marginLeft: 5,
  },
  saveButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 12,
  },
  emptyText: {
    color: '#777777',
    fontSize: 13,
    marginTop: 5,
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