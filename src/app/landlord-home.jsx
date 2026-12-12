
<<<<<<< HEAD
import React from 'react';
=======
import React, { useEffect, useState } from 'react';
>>>>>>> origin/local-rentbhutan
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
<<<<<<< HEAD
import { useProperties } from '../context/PropertiesContext';
=======
import { onAuthStateChanged } from 'firebase/auth';

import { useProperties } from '../context/PropertiesContext';
import { auth } from '../services/firebase';
>>>>>>> origin/local-rentbhutan
import { COLORS } from '../constants/colors';
import BottomNavigation from '../components/BottomNavigation';

export default function LandlordHomeScreen() {
  const router = useRouter();
<<<<<<< HEAD
  const { properties, deleteProperty, updateProperty } = useProperties();

  const total = properties.length;
  const available = properties.filter(
    (p) => p.available !== false
  ).length;
=======

  const { properties, deleteProperty, updateProperty } = useProperties();

  const [currentUserId, setCurrentUserId] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Get the currently logged-in landlord.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUserId(user ? user.uid : null);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  // Display only properties owned by the logged-in landlord.
  const myProperties = currentUserId
    ? properties.filter(
        (property) => property.createdBy === currentUserId
      )
    : [];

  // Calculate statistics using only owned properties.
  const total = myProperties.length;

  const available = myProperties.filter(
    (property) => property.available !== false
  ).length;

>>>>>>> origin/local-rentbhutan
  const unavailable = total - available;

  const confirmDelete = (property) => {
    Alert.alert(
      'Delete Property',
      `Are you sure you want to delete "${property.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteProperty(property.id),
        },
      ]
    );
  };

  const toggleAvailability = (property) => {
    updateProperty(property.id, {
      available: property.available === false,
    });
  };

  return (
<<<<<<< HEAD
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.screen}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Dashboard Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Landlord Dashboard</Text>
            <Text style={styles.subtitle}>
              Manage your rental properties
            </Text>
          </View>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => router.push('/profile')}
          >
            <Text style={styles.avatarText}>L</Text>
          </TouchableOpacity>
        </View>

        {/* Dashboard Statistics */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: '#16A36A' }]}>
              {available}
            </Text>
            <Text style={styles.statLabel}>Available</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: '#D97706' }]}>
              {unavailable}
            </Text>
            <Text style={styles.statLabel}>Unavailable</Text>
          </View>
        </View>

        {/* Add Property Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-property')}
        >
          <Text style={styles.addButtonText}>
            ＋ Add New Property
          </Text>
        </TouchableOpacity>

        {/* Properties Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Properties</Text>
          <Text style={styles.count}>{total} listings</Text>
        </View>

        <Text style={styles.notice}>
          Demo listings are shown here. Landlord account ownership will be
          connected when authentication and the database are implemented.
        </Text>

        {properties.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No properties yet</Text>
            <Text style={styles.emptyText}>
              Add your first rental property to get started.
            </Text>
          </View>
        ) : (
          properties.map((property) => (
            <View key={property.id} style={styles.propertyCard}>
              {property.imageUri ? (
                <Image
                  source={{ uri: property.imageUri }}
                  style={styles.propertyImage}
                />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.placeholderText}>Property</Text>
                </View>
              )}

              <View style={styles.cardBody}>
                <View style={styles.titleRow}>
                  <Text
                    style={styles.propertyTitle}
                    numberOfLines={1}
                  >
                    {property.title}
                  </Text>

                  <View
                    style={[
                      styles.status,
                      property.available === false
                        ? styles.unavailableStatus
                        : styles.availableStatus,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        property.available === false
                          ? styles.unavailableText
                          : styles.availableText,
                      ]}
                    >
                      {property.available === false
                        ? 'Unavailable'
                        : 'Available'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.location}>
                  {property.location}
                </Text>

                <Text style={styles.price}>
                  Nu. {Number(property.price).toLocaleString('en-IN')}
                  <Text style={styles.month}> / month</Text>
                </Text>

                {/* Property Actions */}
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() =>
                      router.push({
                        pathname: '/add-property',
                        params: { id: String(property.id) },
                      })
                    }
                  >
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.toggleButton}
                    onPress={() => toggleAvailability(property)}
                  >
                    <Text style={styles.toggleText}>
                      {property.available === false
                        ? 'Make Available'
                        : 'Mark Unavailable'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => confirmDelete(property)}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Landlord Bottom Navigation */}
      <BottomNavigation role="landlord" active="home" />
    </View>
=======
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.screen}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Dashboard Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                Landlord Dashboard
              </Text>
              <Text style={styles.subtitle}>
                Manage your rental properties
              </Text>
            </View>

            <TouchableOpacity
              style={styles.avatar}
              onPress={() => router.push('/profile')}
            >
              <Text style={styles.avatarText}>L</Text>
            </TouchableOpacity>
          </View>

          {/* Dashboard Statistics */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{total}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>

            <View style={styles.statCard}>
              <Text
                style={[
                  styles.statNumber,
                  { color: '#16A36A' },
                ]}
              >
                {available}
              </Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>

            <View style={styles.statCard}>
              <Text
                style={[
                  styles.statNumber,
                  { color: '#D97706' },
                ]}
              >
                {unavailable}
              </Text>
              <Text style={styles.statLabel}>Unavailable</Text>
            </View>
          </View>

          {/* Add Property Button */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/add-property')}
          >
            <Text style={styles.addButtonText}>
              ＋ Add New Property
            </Text>
          </TouchableOpacity>

          {/* Properties Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Your Properties
            </Text>

            <Text style={styles.count}>
              {total} listings
            </Text>
          </View>

          {authLoading ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>
                Loading your properties...
              </Text>
            </View>
          ) : !currentUserId ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                Please log in
              </Text>
              <Text style={styles.emptyText}>
                Log in to view your rental properties.
              </Text>
            </View>
          ) : myProperties.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                No properties yet
              </Text>
              <Text style={styles.emptyText}>
                Add your first rental property to get started.
              </Text>
            </View>
          ) : (
            myProperties.map((property) => (
              <View
                key={property.id}
                style={styles.propertyCard}
              >
                {property.imageUri ? (
                  <Image
                    source={{ uri: property.imageUri }}
                    style={styles.propertyImage}
                  />
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <Text style={styles.placeholderText}>
                      Property
                    </Text>
                  </View>
                )}

                <View style={styles.cardBody}>
                  <View style={styles.titleRow}>
                    <Text
                      style={styles.propertyTitle}
                      numberOfLines={1}
                    >
                      {property.title}
                    </Text>

                    <View
                      style={[
                        styles.status,
                        property.available === false
                          ? styles.unavailableStatus
                          : styles.availableStatus,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          property.available === false
                            ? styles.unavailableText
                            : styles.availableText,
                        ]}
                      >
                        {property.available === false
                          ? 'Unavailable'
                          : 'Available'}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.location}>
                    {property.location}
                  </Text>

                  <Text style={styles.price}>
                    Nu. {Number(property.price).toLocaleString('en-IN')}
                    <Text style={styles.month}> / month</Text>
                  </Text>

                  {/* Property Actions */}
                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() =>
                        router.push({
                          pathname: '/add-property',
                          params: { id: String(property.id) },
                        })
                      }
                    >
                      <Text style={styles.editText}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.toggleButton}
                      onPress={() => toggleAvailability(property)}
                    >
                      <Text style={styles.toggleText}>
                        {property.available === false
                          ? 'Make Available'
                          : 'Mark Unavailable'}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => confirmDelete(property)}
                    >
                      <Text style={styles.deleteText}>
                        Delete
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}
        </ScrollView>

        {/* Landlord Bottom Navigation */}
        <BottomNavigation role="landlord" active="home" />
      </View>
>>>>>>> origin/local-rentbhutan
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
<<<<<<< HEAD
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
=======
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

>>>>>>> origin/local-rentbhutan
  screen: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  container: {
    flex: 1,
  },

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
    alignItems: 'center',
    marginBottom: 22,
  },

  greeting: {
    flexShrink: 1,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  subtitle: {
    color: '#777777',
    marginTop: 5,
    fontSize: 13,
  },

  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#E5EDF8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 17,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
  },

  statNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.primary,
  },

  statLabel: {
    color: '#777777',
    fontSize: 12,
    marginTop: 4,
  },

  addButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },

  count: {
    color: '#777777',
    fontSize: 12,
  },

<<<<<<< HEAD
  notice: {
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
    marginTop: 8,
    marginBottom: 14,
  },

=======
>>>>>>> origin/local-rentbhutan
  propertyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 2,
  },

  propertyImage: {
    width: '100%',
    aspectRatio: 1.7,
  },

  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1.7,
    backgroundColor: '#E8EEF6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    color: COLORS.primary,
    fontWeight: '600',
  },

  cardBody: {
    padding: 13,
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  propertyTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
  },

  status: {
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  availableStatus: {
    backgroundColor: '#E5F6ED',
  },

  unavailableStatus: {
    backgroundColor: '#FFF0D9',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },

  availableText: {
    color: '#16834F',
  },

  unavailableText: {
    color: '#B36B00',
  },

  location: {
    color: '#777777',
    fontSize: 12,
    marginTop: 7,
  },

  price: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 9,
  },

  month: {
    color: '#888888',
    fontSize: 11,
    fontWeight: 'normal',
  },

  actions: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 14,
  },

  editButton: {
    backgroundColor: '#EAF0F8',
    padding: 9,
    borderRadius: 7,
    flex: 1,
    alignItems: 'center',
  },

  editText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 11,
  },

  toggleButton: {
    backgroundColor: '#F0F2F5',
    padding: 9,
    borderRadius: 7,
    flex: 1.5,
    alignItems: 'center',
  },

  toggleText: {
    color: '#555555',
    fontWeight: '600',
    fontSize: 10,
  },

  deleteButton: {
    backgroundColor: '#FDECEC',
    padding: 9,
    borderRadius: 7,
    flex: 1,
    alignItems: 'center',
  },

  deleteText: {
    color: '#D32F2F',
    fontWeight: '600',
    fontSize: 11,
  },

  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    marginTop: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },

  emptyText: {
    color: '#777777',
    marginTop: 7,
    textAlign: 'center',
  },
});
