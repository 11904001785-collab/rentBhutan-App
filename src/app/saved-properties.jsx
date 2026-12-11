
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import BottomNavigation from '../components/BottomNavigation';
import { useProperties } from '../context/PropertiesContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { COLORS } from '../constants/colors';

export default function SavedPropertiesScreen() {
  const router = useRouter();

  const { properties, propertiesLoading } = useProperties();
  const {
    savedIds,
    savedLoading,
    removeSaved,
  } = useSavedProperties();

  const savedProperties = properties.filter((property) =>
    savedIds.includes(String(property.id))
  );

  const openDetails = (property) => {
    router.push({
      pathname: '/property-details',
      params: { id: String(property.id) },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>My Favourite Properties</Text>
          <Text style={styles.subtitle}>
            Start exploring and save properties you like.
          </Text>

          {savedLoading || propertiesLoading ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Loading saved properties...</Text>
            </View>
          ) : savedProperties.length === 0 ? (
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="heart-outline"
                  size={42}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.emptyTitle}>No saved properties yet</Text>
              <Text style={styles.emptyText}>
                Explore available rentals and save the properties you like.
              </Text>
              <TouchableOpacity
                style={styles.browseButton}
                onPress={() => router.replace('/tenant-home')}
              >
                <Text style={styles.browseButtonText}>Explore Properties</Text>
              </TouchableOpacity>
            </View>
          ) : (
            savedProperties.map((property) => (
              <View style={styles.card} key={String(property.id)}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => openDetails(property)}
                >
                  {property.imageUri ? (
                    <Image
                      source={{ uri: property.imageUri }}
                      style={styles.propertyImage}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Ionicons
                        name="home-outline"
                        size={38}
                        color={COLORS.primary}
                      />
                      <Text style={styles.placeholderText}>
                        Property Image
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => removeSaved(property.id)}
                  accessibilityLabel="Remove from saved properties"
                >
                  <Ionicons name="heart" size={22} color="#D83B55" />
                </TouchableOpacity>

                <View style={styles.cardBody}>
                  <Text style={styles.propertyTitle} numberOfLines={1}>
                    {property.title}
                  </Text>

                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={15}
                      color={COLORS.textSecondary}
                    />
                    <Text style={styles.location}>{property.location}</Text>
                  </View>

                  <Text style={styles.price}>
                    Nu. {Number(property.price).toLocaleString('en-IN')}
                    <Text style={styles.month}> / month</Text>
                  </Text>

                  <View style={styles.specs}>
                    <Text style={styles.spec}>
                      <Ionicons name="bed-outline" size={14} />
                      {' '}{property.bedrooms} Bedroom(s)
                    </Text>
                    <Text style={styles.spec}>
                      <Ionicons name="water-outline" size={14} />
                      {' '}{property.bathrooms} Bathroom(s)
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
                      style={styles.detailsButton}
                      onPress={() => openDetails(property)}
                    >
                      <Text style={styles.detailsText}>View Details</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}
        </ScrollView>

        <BottomNavigation role="tenant" active="saved" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 17,
    paddingTop: 22,
    paddingBottom: 26,
    flexGrow: 1,
  },
  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 7,
    marginBottom: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 2,
  },
  propertyImage: {
    width: '100%',
    aspectRatio: 1.65,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1.65,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  placeholderText: {
    color: COLORS.primary,
    fontSize: 12,
  },
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: 15,
  },
  propertyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    gap: 4,
  },
  location: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 10,
  },
  month: {
    fontSize: 12,
    fontWeight: '400',
    color: COLORS.textSecondary,
  },
  specs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
    marginTop: 12,
  },
  spec: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  removeButton: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: COLORS.error,
    fontSize: 13,
    fontWeight: '600',
  },
  detailsButton: {
    flex: 1,
    minHeight: 44,
    backgroundColor: COLORS.primary,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  emptyIcon: {
    width: 78,
    height: 78,
    borderRadius: 40,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  browseButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    paddingHorizontal: 23,
    paddingVertical: 12,
    marginTop: 20,
  },
  browseButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
