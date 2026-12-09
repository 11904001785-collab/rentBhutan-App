import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { PROPERTIES } from '../data/properties';
import { useSavedProperties } from '../context/SavedPropertiesContext';

export default function SavedProperties() {
  const router = useRouter();
  const { savedIds, removeSaved, toggleSaved } = useSavedProperties();

  const savedProperties = PROPERTIES.filter((property) =>
    savedIds.includes(property.id)
  );

  const formatPrice = (price) => `Nu. ${price.toLocaleString('en-IN')}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Favourite Properties</Text>
          <Text style={styles.subtitle}>
            Start exploring and save properties you like.
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {savedProperties.length > 0 ? (
          savedProperties.map((property) => (
            <View key={property.id} style={styles.propertyCard}>
              <View style={styles.propertyImage}>
                <Ionicons name="home-outline" size={42} color="#5B84B1" />

                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => toggleSaved(property.id)}
                >
                  <Ionicons name="heart" size={22} color="#E05252" />
                </TouchableOpacity>
              </View>

              <View style={styles.propertyDetails}>
                <Text style={styles.propertyTitle}>{property.title}</Text>

                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={15}
                    color="#6B7280"
                  />
                  <Text style={styles.locationText}>
                    {property.location}
                  </Text>
                </View>

                <Text style={styles.price}>
                  {formatPrice(property.price)}
                  <Text style={styles.perMonth}> / month</Text>
                </Text>

                <View style={styles.specifications}>
                  <Text style={styles.specText}>
                    <Ionicons name="bed-outline" size={15} />{' '}
                    {property.bedrooms} Bedrooms
                  </Text>

                  <Text style={styles.specText}>
                    <Ionicons name="water-outline" size={15} />{' '}
                    {property.bathrooms} Washrooms
                  </Text>
                </View>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeSaved(property.id)}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() =>
                      router.push({
                        pathname: '/property-details',
                        params: { id: property.id },
                      })
                    }
                  >
                    <Text style={styles.viewText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Ionicons name="heart-outline" size={43} color="#5B84B1" />
            </View>

            <Text style={styles.emptyTitle}>No Saved Properties Yet</Text>

            <Text style={styles.emptyText}>
              Start exploring and save properties you like. They will appear
              here.
            </Text>

            <TouchableOpacity
              style={styles.exploreButton}
              onPress={() => router.replace('/tenant-home')}
            >
              <Text style={styles.exploreButtonText}>Explore Properties</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.replace('/tenant-home')}
        >
          <Ionicons name="home-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="heart" size={22} color="#2B5B9E" />
          <Text style={styles.activeTabText}>Saved</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            alert('Chat functionality will be added in a later stage.')
          }
        >
          <Ionicons name="chatbubble-outline" size={22} color="#777777" />
          <Text style={styles.tabText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() =>
            alert('Profile functionality will be added in a later stage.')
          }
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 18,
  },
  title: { fontSize: 21, fontWeight: 'bold', color: '#1A1A1A' },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 7,
    lineHeight: 19,
  },
  content: { paddingHorizontal: 18, paddingBottom: 20 },
  propertyCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 17,
    backgroundColor: '#FFFFFF',
  },
  propertyImage: {
    height: 135,
    backgroundColor: '#EAF0F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 37,
    height: 37,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  propertyDetails: { padding: 14 },
  propertyTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  locationText: { fontSize: 12, color: '#6B7280' },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2B5B9E',
    marginTop: 12,
  },
  perMonth: { fontSize: 12, color: '#6B7280', fontWeight: 'normal' },
  specifications: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 12,
  },
  specText: { fontSize: 12, color: '#6B7280' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 17 },
  removeButton: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#2B5B9E',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: '#2B5B9E', fontSize: 13, fontWeight: '600' },
  viewButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#2B5B9E',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingTop: 100,
  },
  emptyIcon: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#EEF3FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginTop: 20,
  },
  emptyText: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  exploreButton: {
    backgroundColor: '#2B5B9E',
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 9,
    marginTop: 22,
  },
  exploreButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  bottomBar: {
    height: 65,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: { alignItems: 'center', justifyContent: 'center', gap: 3 },
  activeTabText: { color: '#2B5B9E', fontSize: 11, fontWeight: '600' },
  tabText: { color: '#777777', fontSize: 11 },
});