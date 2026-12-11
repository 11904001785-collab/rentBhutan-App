
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  TextInput,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const BHUTAN_CENTER = {
  latitude: 27.4728,
  longitude: 89.639,
};

export default function LocationPickerScreen() {
  const router = useRouter();

  const [latitude, setLatitude] = useState(
    String(BHUTAN_CENTER.latitude)
  );
  const [longitude, setLongitude] = useState(
    String(BHUTAN_CENTER.longitude)
  );
  const [loadingLocation, setLoadingLocation] = useState(false);

  const useCurrentLocation = async () => {
    try {
      setLoadingLocation(true);

      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Location permission required',
          'Please allow RentBhutan to access your location.'
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLatitude(String(position.coords.latitude));
      setLongitude(String(position.coords.longitude));
    } catch (error) {
      Alert.alert(
        'Location unavailable',
        'Unable to get your current location. Please try again.'
      );
    } finally {
      setLoadingLocation(false);
    }
  };

  const confirmLocation = () => {
    Keyboard.dismiss();

    const parsedLatitude = Number(latitude);
    const parsedLongitude = Number(longitude);

    if (
      !latitude.trim() ||
      !longitude.trim() ||
      !Number.isFinite(parsedLatitude) ||
      !Number.isFinite(parsedLongitude) ||
      parsedLatitude < -90 ||
      parsedLatitude > 90 ||
      parsedLongitude < -180 ||
      parsedLongitude > 180
    ) {
      Alert.alert(
        'Invalid location',
        'Please enter valid latitude and longitude coordinates.'
      );
      return;
    }

    router.replace({
      pathname: '/add-property',
      params: {
        latitude: String(parsedLatitude),
        longitude: String(parsedLongitude),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.headerText}>
          <Text style={styles.title}>Select Property Location</Text>
          <Text style={styles.subtitle}>
            Enter the property's coordinates or use GPS.
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.locationIconContainer}>
          <Ionicons
            name="location"
            size={58}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.sectionTitle}>Property Coordinates</Text>

        <Text style={styles.description}>
          Set the exact location of your rental property using its
          latitude and longitude.
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Latitude</Text>
          <TextInput
            style={styles.input}
            value={latitude}
            onChangeText={setLatitude}
            keyboardType="decimal-pad"
            placeholder="Enter latitude"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Longitude</Text>
          <TextInput
            style={styles.input}
            value={longitude}
            onChangeText={setLongitude}
            keyboardType="decimal-pad"
            placeholder="Enter longitude"
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        <TouchableOpacity
          style={styles.currentLocationButton}
          onPress={useCurrentLocation}
          disabled={loadingLocation}
          activeOpacity={0.85}
        >
          {loadingLocation ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <Ionicons
              name="locate"
              size={21}
              color={COLORS.primary}
            />
          )}

          <Text style={styles.currentLocationText}>
            {loadingLocation
              ? 'Getting your location...'
              : 'Use My Current Location'}
          </Text>
        </TouchableOpacity>

        <View style={styles.noteContainer}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.primary}
          />
          <Text style={styles.noteText}>
            The default coordinates point to Thimphu, Bhutan.
            You can update them manually or use your phone's GPS.
          </Text>
        </View>
      </View>

      <View style={styles.bottomPanel}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={confirmLocation}
          activeOpacity={0.85}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={21}
            color="#FFFFFF"
          />
          <Text style={styles.confirmButtonText}>
            Confirm Location
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  locationIconContainer: {
    alignSelf: 'center',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 25,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.text,
    backgroundColor: COLORS.background,
  },
  currentLocationButton: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 5,
  },
  currentLocationText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    backgroundColor: COLORS.secondaryLight,
    padding: 13,
    borderRadius: 10,
    marginTop: 22,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  bottomPanel: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  confirmButton: {
    minHeight: 50,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
