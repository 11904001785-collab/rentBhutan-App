<<<<<<< HEAD
import React, { useState } from 'react';
=======

import React, { useEffect, useState } from 'react';
>>>>>>> origin/local-rentbhutan

import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
<<<<<<< HEAD

import { useProperties } from '../context/PropertiesContext';
import { COLORS } from '../constants/colors';
=======
import { onAuthStateChanged } from 'firebase/auth';

import { useProperties } from '../context/PropertiesContext';
import { auth } from '../services/firebase';
import { COLORS } from '../constants/colors';
import BottomNavigation from '../components/BottomNavigation';
>>>>>>> origin/local-rentbhutan

export default function MyPropertiesScreen() {
  const {
    properties,
    propertiesLoading,
    propertiesError,
    deleteProperty,
    updateProperty,
  } = useProperties();

  const [processingId, setProcessingId] = useState(null);
<<<<<<< HEAD
=======
  const [currentUserId, setCurrentUserId] = useState(
    auth.currentUser?.uid || null
  );

  // Track the currently logged-in landlord.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUserId(user?.uid || null);
    });

    return unsubscribe;
  }, []);

  // Display only properties belonging to this landlord.
  const myProperties = currentUserId
    ? properties.filter(
        (property) => property.createdBy === currentUserId
      )
    : [];

  const availableCount = myProperties.filter(
    (property) => property.available !== false
  ).length;

  const unavailableCount = myProperties.filter(
    (property) => property.available === false
  ).length;

  // --------------------------------------------------
  // DELETE PROPERTY
  // --------------------------------------------------
>>>>>>> origin/local-rentbhutan

  const handleDelete = (property) => {
    Alert.alert(
      'Delete Property',
      `Are you sure you want to delete "${property.title}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setProcessingId(String(property.id));
              await deleteProperty(property.id);
            } catch (error) {
              console.error('Delete property error:', error);
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
              Alert.alert(
                'Unable to delete',
                error?.message || 'Please try again.'
              );
            } finally {
              setProcessingId(null);
            }
          },
        },
      ]
    );
  };

<<<<<<< HEAD
=======
  // --------------------------------------------------
  // CHANGE AVAILABILITY
  // --------------------------------------------------

>>>>>>> origin/local-rentbhutan
  const handleAvailabilityChange = async (property) => {
    try {
      setProcessingId(String(property.id));

      await updateProperty(property.id, {
        available: property.available === false,
      });
    } catch (error) {
      console.error('Update availability error:', error);
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
      Alert.alert(
        'Unable to update',
        error?.message || 'Please try again.'
      );
    } finally {
      setProcessingId(null);
    }
  };

<<<<<<< HEAD
  const openEditScreen = (property) => {
    router.push({
      pathname: '/add-property',
      params: { id: String(property.id) },
    });
  };

  const renderProperty = (property) => {
    const isProcessing = processingId === String(property.id);
=======
  // --------------------------------------------------
  // EDIT PROPERTY
  // --------------------------------------------------

  const openEditScreen = (property) => {
    router.push({
      pathname: '/add-property',
      params: {
        id: String(property.id),
      },
    });
  };

  // --------------------------------------------------
  // PROPERTY CARD
  // --------------------------------------------------

  const renderProperty = (property) => {
    const isProcessing =
      processingId === String(property.id);
>>>>>>> origin/local-rentbhutan

    return (
      <View key={String(property.id)} style={styles.propertyCard}>
        <View style={styles.cardTop}>
          {property.imageUri ? (
            <Image
              source={{ uri: property.imageUri }}
              style={styles.propertyImage}
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons
                name="home-outline"
                size={32}
                color={COLORS.secondary}
              />
            </View>
          )}

          <View style={styles.propertyInfo}>
            <Text style={styles.propertyTitle} numberOfLines={2}>
              {property.title}
            </Text>

            <View style={styles.locationRow}>
              <Ionicons
                name="location-outline"
                size={14}
                color={COLORS.textSecondary}
              />
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
              <Text style={styles.locationText} numberOfLines={1}>
                {property.location}
              </Text>
            </View>

            <Text style={styles.price}>
              Nu {Number(property.price || 0).toLocaleString('en-IN')}
              <Text style={styles.perMonth}> / month</Text>
            </Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons
              name="bed-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>
              {property.bedrooms} Beds
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons
              name="water-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>
              {property.bathrooms} Baths
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons
              name="business-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>
              {property.type}
            </Text>
          </View>
        </View>

        <View style={styles.availabilityRow}>
          <View>
            <Text style={styles.availabilityTitle}>
              Listing availability
            </Text>
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
            <Text
              style={[
                styles.availabilityStatus,
                property.available
                  ? styles.availableText
                  : styles.unavailableText,
              ]}
            >
              {property.available ? 'Available' : 'Unavailable'}
            </Text>
          </View>

          {isProcessing ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <Switch
              value={property.available !== false}
<<<<<<< HEAD
              onValueChange={() => handleAvailabilityChange(property)}
=======
              onValueChange={() =>
                handleAvailabilityChange(property)
              }
>>>>>>> origin/local-rentbhutan
              trackColor={{
                false: '#D1D5DB',
                true: COLORS.secondary,
              }}
              thumbColor={COLORS.white}
            />
          )}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => openEditScreen(property)}
            disabled={isProcessing}
          >
            <Ionicons
              name="create-outline"
              size={17}
              color={COLORS.primary}
            />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDelete(property)}
            disabled={isProcessing}
          >
            <Ionicons
              name="trash-outline"
              size={17}
              color={COLORS.error}
            />
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

<<<<<<< HEAD
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Properties</Text>
          <Text style={styles.headerSubtitle}>
            Manage your rental listings
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-property')}
        >
          <Ionicons name="add" size={23} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryLabel}>Total Properties</Text>
          <Text style={styles.summaryNumber}>{properties.length}</Text>
        </View>

        <View style={styles.summaryDivider} />

        <View>
          <Text style={styles.summaryLabel}>Available</Text>
          <Text style={styles.summaryNumber}>
            {properties.filter((item) => item.available !== false).length}
          </Text>
        </View>

        <View style={styles.summaryDivider} />

        <View>
          <Text style={styles.summaryLabel}>Unavailable</Text>
          <Text style={styles.summaryNumber}>
            {properties.filter((item) => item.available === false).length}
          </Text>
        </View>
      </View>

      {propertiesLoading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.stateText}>Loading your properties...</Text>
        </View>
      ) : propertiesError ? (
        <View style={styles.centerState}>
          <Ionicons
            name="alert-circle-outline"
            size={42}
            color={COLORS.error}
          />
          <Text style={styles.emptyTitle}>Unable to load properties</Text>
          <Text style={styles.stateText}>
            {propertiesError.message || 'Please restart the app and try again.'}
          </Text>
        </View>
      ) : properties.length === 0 ? (
        <View style={styles.centerState}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="home-outline"
              size={42}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.emptyTitle}>No properties yet</Text>
          <Text style={styles.stateText}>
            Add your first rental property to start managing your listings.
          </Text>

          <TouchableOpacity
            style={styles.emptyAddButton}
            onPress={() => router.push('/add-property')}
          >
            <Ionicons name="add" size={19} color={COLORS.white} />
            <Text style={styles.emptyAddButtonText}>Add Property</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        >
          <Text style={styles.listHeading}>
            Your Listings ({properties.length})
          </Text>

          {properties.map(renderProperty)}
        </ScrollView>
      )}
=======
  // --------------------------------------------------
  // SCREEN
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              router.replace({
                pathname: '/landlord-home',
                params: { role: 'landlord' },
              })
            }
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={COLORS.primary}
            />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>My Properties</Text>
            <Text style={styles.headerSubtitle}>
              Manage your rental listings
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/add-property')}
          >
            <Ionicons
              name="add"
              size={23}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>

        {/* LANDLORD SUMMARY */}

        <View style={styles.summary}>
          <View>
            <Text style={styles.summaryLabel}>Total Properties</Text>
            <Text style={styles.summaryNumber}>
              {myProperties.length}
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View>
            <Text style={styles.summaryLabel}>Available</Text>
            <Text style={styles.summaryNumber}>
              {availableCount}
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View>
            <Text style={styles.summaryLabel}>Unavailable</Text>
            <Text style={styles.summaryNumber}>
              {unavailableCount}
            </Text>
          </View>
        </View>

        {/* LOADING */}

        {propertiesLoading ? (
          <View style={styles.centerState}>
            <ActivityIndicator
              size="large"
              color={COLORS.primary}
            />
            <Text style={styles.stateText}>
              Loading your properties...
            </Text>
          </View>
        ) : propertiesError ? (
          <View style={styles.centerState}>
            <Ionicons
              name="alert-circle-outline"
              size={42}
              color={COLORS.error}
            />

            <Text style={styles.emptyTitle}>
              Unable to load properties
            </Text>

            <Text style={styles.stateText}>
              {typeof propertiesError === 'string'
                ? propertiesError
                : propertiesError.message ||
                  'Please restart the app and try again.'}
            </Text>
          </View>
        ) : myProperties.length === 0 ? (
          /* EMPTY STATE */

          <View style={styles.centerState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="home-outline"
                size={42}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              No properties yet
            </Text>

            <Text style={styles.stateText}>
              Add your first rental property to start managing
              your listings.
            </Text>

            <TouchableOpacity
              style={styles.emptyAddButton}
              onPress={() => router.push('/add-property')}
            >
              <Ionicons
                name="add"
                size={19}
                color={COLORS.white}
              />
              <Text style={styles.emptyAddButtonText}>
                Add Property
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* PROPERTY LIST */

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          >
            <Text style={styles.listHeading}>
              Your Listings ({myProperties.length})
            </Text>

            {myProperties.map(renderProperty)}
          </ScrollView>
        )}

        <BottomNavigation
          role="landlord"
          active="properties"
        />
      </View>
>>>>>>> origin/local-rentbhutan
    </SafeAreaView>
  );
}

<<<<<<< HEAD
=======
// --------------------------------------------------
// STYLES
// --------------------------------------------------

>>>>>>> origin/local-rentbhutan
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
<<<<<<< HEAD
  header: {
    paddingHorizontal: 20,
=======

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingHorizontal: 16,
>>>>>>> origin/local-rentbhutan
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
<<<<<<< HEAD
  },
=======
    gap: 10,
  },

  backButton: {
    width: 34,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
  },

>>>>>>> origin/local-rentbhutan
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  addButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  summary: {
    marginHorizontal: 18,
    marginTop: 5,
    marginBottom: 17,
    paddingVertical: 17,
    paddingHorizontal: 12,
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  summaryLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  summaryNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 5,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  summaryDivider: {
    height: 34,
    width: 1,
    backgroundColor: COLORS.border,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 35,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  listHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 13,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  propertyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    marginBottom: 15,
  },
<<<<<<< HEAD
  cardTop: {
    flexDirection: 'row',
  },
=======

  cardTop: {
    flexDirection: 'row',
  },

>>>>>>> origin/local-rentbhutan
  propertyImage: {
    width: 105,
    height: 105,
    borderRadius: 11,
    backgroundColor: COLORS.backgroundLight,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  imagePlaceholder: {
    width: 105,
    height: 105,
    borderRadius: 11,
    backgroundColor: COLORS.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  propertyInfo: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  propertyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 21,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  locationText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 3,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 9,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  perMonth: {
    fontSize: 11,
    fontWeight: '400',
    color: COLORS.textSecondary,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    marginTop: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  detailText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  availabilityTitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  availabilityStatus: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },
<<<<<<< HEAD
  availableText: {
    color: COLORS.success,
  },
  unavailableText: {
    color: COLORS.error,
  },
=======

  availableText: {
    color: COLORS.success,
  },

  unavailableText: {
    color: COLORS.error,
  },

>>>>>>> origin/local-rentbhutan
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  editButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  editButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  deleteButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FECACA',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  deleteButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.error,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 35,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  stateText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 9,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  emptyAddButton: {
    height: 45,
    paddingHorizontal: 20,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 20,
  },
<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
  emptyAddButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
<<<<<<< HEAD
});
=======
});
>>>>>>> origin/local-rentbhutan
