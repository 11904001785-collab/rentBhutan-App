import React, { useEffect, useState } from 'react';
<<<<<<< HEAD

=======
>>>>>>> origin/local-rentbhutan
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
<<<<<<< HEAD
=======
  Modal,
>>>>>>> origin/local-rentbhutan
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
<<<<<<< HEAD

=======
>>>>>>> origin/local-rentbhutan
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';

<<<<<<< HEAD
import { useProperties } from '../context/PropertiesContext';
import { COLORS } from '../constants/colors';

const AREAS = [
  'Babesa',
  'Changjiji',
  'Hejo',
  'Semtokha',
  'Thimphu',
];

const TYPES = [
  'Apartment',
  'House',
  'Room',
  'Studio',
];

export default function AddPropertyScreen() {
  const { id } = useLocalSearchParams();

  const {
    addProperty,
    updateProperty,
    getProperty,
    propertiesLoading,
  } = useProperties();

  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [area, setArea] = useState('Babesa');
=======
import { useProperties, DZONGKHAGS, parsePropertyLocation } from '../context/PropertiesContext';
import { COLORS } from '../constants/colors';

const TYPES = ['Apartment', 'House', 'Room', 'Studio'];

export default function AddPropertyScreen() {
  const { id } = useLocalSearchParams();
  const { addProperty, updateProperty, getProperty, propertiesLoading } = useProperties();
  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [dzongkhag, setDzongkhag] = useState('Thimphu');
  const [locality, setLocality] = useState('');
  const [locationModalVisible, setLocationModalVisible] = useState(false);
>>>>>>> origin/local-rentbhutan
  const [type, setType] = useState('Apartment');
  const [price, setPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [landlord, setLandlord] = useState('');
  const [description, setDescription] = useState('');
<<<<<<< HEAD

=======
>>>>>>> origin/local-rentbhutan
  const [furnished, setFurnished] = useState(false);
  const [parking, setParking] = useState(false);
  const [available, setAvailable] = useState(true);
  const [imageUri, setImageUri] = useState(null);
<<<<<<< HEAD

  const [saving, setSaving] = useState(false);

  // Load the existing property when editing.
  useEffect(() => {
    if (!id || propertiesLoading) return;

    const property = getProperty(id);

=======
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id || propertiesLoading) return;
    const property = getProperty(id);
>>>>>>> origin/local-rentbhutan
    if (!property) {
      Alert.alert('Property not found', 'This property may have been deleted.');
      router.back();
      return;
    }
<<<<<<< HEAD

    setTitle(property.title || '');
    setArea(
      property.location?.split(',')[0]?.trim() || 'Babesa'
    );
=======
    const parsedLocation = parsePropertyLocation(property.location || '');
    setTitle(property.title || '');
    setDzongkhag(property.dzongkhag || parsedLocation.dzongkhag || 'Thimphu');
    setLocality(property.locality ?? parsedLocation.locality ?? '');
>>>>>>> origin/local-rentbhutan
    setType(property.type || 'Apartment');
    setPrice(String(property.price || ''));
    setBedrooms(String(property.bedrooms ?? 1));
    setBathrooms(String(property.bathrooms ?? 1));
    setLandlord(property.landlord || '');
    setDescription(property.description || '');
    setFurnished(Boolean(property.furnished));
    setParking((property.facilities || []).includes('Parking'));
    setAvailable(property.available !== false);
    setImageUri(property.imageUri || null);
<<<<<<< HEAD
  }, [id, propertiesLoading]);

  const chooseImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow photo library access to upload a property picture.'
        );
        return;
      }

=======
  }, [id, propertiesLoading, getProperty]);

  const chooseImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Please allow photo library access to upload a property picture.');
        return;
      }
>>>>>>> origin/local-rentbhutan
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });
<<<<<<< HEAD

      if (!result.canceled && result.assets?.length > 0) {
        setImageUri(result.assets[0].uri);
      }
=======
      if (!result.canceled && result.assets?.length > 0) setImageUri(result.assets[0].uri);
>>>>>>> origin/local-rentbhutan
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Unable to select the image.');
    }
  };

  const saveProperty = async () => {
<<<<<<< HEAD
    if (!title.trim()) {
      Alert.alert('Missing information', 'Please enter a property title.');
      return;
    }

    if (!area) {
      Alert.alert('Missing information', 'Please select an area.');
      return;
    }

    if (!price.trim() || Number(price) <= 0) {
      Alert.alert('Invalid price', 'Please enter a valid monthly rent.');
      return;
    }

    if (!landlord.trim()) {
      Alert.alert('Missing information', 'Please enter the landlord name.');
      return;
    }

    if (Number(bedrooms) < 0 || Number(bathrooms) < 0) {
      Alert.alert('Invalid information', 'Bedrooms and bathrooms cannot be negative.');
      return;
    }

    const facilities = [];

    if (parking) facilities.push('Parking');
    if (furnished) facilities.push('Furnished');

    const amenities = [
      '24/7 Electricity',
      '24/7 Water',
    ];

    const propertyData = {
      title: title.trim(),
      location: `${area}, Thimphu`,
=======
    if (!title.trim()) return Alert.alert('Missing information', 'Please enter a property title.');
    if (!DZONGKHAGS.includes(dzongkhag)) return Alert.alert('Missing information', 'Please select a dzongkhag.');
    if (!locality.trim()) return Alert.alert('Missing information', 'Please enter the locality, gewog, or area.');
    if (!price.trim() || !Number.isFinite(Number(price)) || Number(price) <= 0) return Alert.alert('Invalid price', 'Please enter a valid monthly rent.');
    if (!landlord.trim()) return Alert.alert('Missing information', 'Please enter the landlord name.');
    if (Number(bedrooms) < 0 || Number(bathrooms) < 0 || !Number.isFinite(Number(bedrooms)) || !Number.isFinite(Number(bathrooms))) {
      return Alert.alert('Invalid information', 'Bedrooms and bathrooms must be valid non-negative numbers.');
    }

    const facilities = [];
    if (parking) facilities.push('Parking');
    if (furnished) facilities.push('Furnished');
    const propertyData = {
      title: title.trim(),
      dzongkhag,
      locality: locality.trim(),
      location: `${dzongkhag}, ${locality.trim()}`,
>>>>>>> origin/local-rentbhutan
      price: Number(price),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      type,
      furnished,
      available,
      landlord: landlord.trim(),
      description: description.trim(),
      facilities,
<<<<<<< HEAD
      amenities,
=======
      amenities: ['24/7 Electricity', '24/7 Water'],
>>>>>>> origin/local-rentbhutan
      imageUri,
    };

    try {
      setSaving(true);
<<<<<<< HEAD

      if (isEditing) {
        await updateProperty(id, propertyData);
      } else {
        await addProperty(propertyData);
      }

      Alert.alert(
        'Success',
        isEditing
          ? 'Property updated successfully.'
          : 'Property added successfully.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/my-properties'),
          },
        ]
      );
    } catch (error) {
      console.error('Save property error:', error);

      Alert.alert(
        'Unable to save',
        error?.message || 'Something went wrong. Please try again.'
      );
=======
      if (isEditing) await updateProperty(id, propertyData);
      else await addProperty(propertyData);
      Alert.alert('Success', isEditing ? 'Property updated successfully.' : 'Property added successfully.', [
        { text: 'OK', onPress: () => router.replace({ pathname: '/my-properties', params: { role: 'landlord' } }) },
      ]);
    } catch (error) {
      console.error('Save property error:', error);
      Alert.alert('Unable to save', error?.message || 'Something went wrong. Please try again.');
>>>>>>> origin/local-rentbhutan
    } finally {
      setSaving(false);
    }
  };

  if (propertiesLoading && isEditing) {
<<<<<<< HEAD
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading property...</Text>
      </SafeAreaView>
    );
=======
    return <SafeAreaView style={styles.loadingContainer}><ActivityIndicator size="large" color={COLORS.primary} /><Text style={styles.loadingText}>Loading property...</Text></SafeAreaView>;
>>>>>>> origin/local-rentbhutan
  }

  return (
    <SafeAreaView style={styles.safeArea}>
<<<<<<< HEAD
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={23} color={COLORS.text} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            {isEditing ? 'Edit Property' : 'Add Property'}
          </Text>

          <View style={styles.headerRight} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.sectionTitle}>Property Picture</Text>

          <TouchableOpacity
            style={styles.imagePicker}
            onPress={chooseImage}
            activeOpacity={0.8}
          >
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.previewImage}
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <View style={styles.uploadIcon}>
                  <Ionicons
                    name="cloud-upload-outline"
                    size={30}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.uploadTitle}>
                  Upload property picture here
                </Text>
                <Text style={styles.uploadSubtitle}>
                  Select a picture from your phone
                </Text>
              </View>
            )}

            <View style={styles.cameraButton}>
              <Ionicons name="camera" size={19} color={COLORS.white} />
            </View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Property Information</Text>

          <Text style={styles.label}>Property Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Modern 2 Bedroom Apartment"
            placeholderTextColor={COLORS.textSecondary}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Location *</Text>
          <View style={styles.optionWrap}>
            {AREAS.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  area === item && styles.optionButtonActive,
                ]}
                onPress={() => setArea(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    area === item && styles.optionTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Property Type</Text>
          <View style={styles.optionWrap}>
            {TYPES.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  type === item && styles.optionButtonActive,
                ]}
                onPress={() => setType(item)}
              >
                <Text
                  style={[
                    styles.optionText,
                    type === item && styles.optionTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Monthly Rent (Nu) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter monthly rent"
            placeholderTextColor={COLORS.textSecondary}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <Text style={styles.label}>Bedrooms</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={bedrooms}
                onChangeText={setBedrooms}
                placeholder="Bedrooms"
              />
            </View>

            <View style={styles.column}>
              <Text style={styles.label}>Bathrooms</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={bathrooms}
                onChangeText={setBathrooms}
                placeholder="Bathrooms"
              />
            </View>
          </View>

          <Text style={styles.label}>Landlord Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter landlord name"
            placeholderTextColor={COLORS.textSecondary}
            value={landlord}
            onChangeText={setLandlord}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Describe your property..."
            placeholderTextColor={COLORS.textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.sectionTitle}>Property Facilities</Text>

          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Ionicons name="car-outline" size={21} color={COLORS.primary} />
              <Text style={styles.switchLabel}>Parking available</Text>
            </View>
            <Switch
              value={parking}
              onValueChange={setParking}
              trackColor={{ false: '#D1D5DB', true: COLORS.secondary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Ionicons name="bed-outline" size={21} color={COLORS.primary} />
              <Text style={styles.switchLabel}>Furnished</Text>
            </View>
            <Switch
              value={furnished}
              onValueChange={setFurnished}
              trackColor={{ false: '#D1D5DB', true: COLORS.secondary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchTextContainer}>
              <Ionicons
                name="checkmark-circle-outline"
                size={21}
                color={COLORS.primary}
              />
              <Text style={styles.switchLabel}>Property available</Text>
            </View>
            <Switch
              value={available}
              onValueChange={setAvailable}
              trackColor={{ false: '#D1D5DB', true: COLORS.secondary }}
              thumbColor={COLORS.white}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && styles.saveButtonDisabled,
            ]}
            onPress={saveProperty}
            disabled={saving}
            activeOpacity={0.85}
          >
            {saving ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.saveButtonText}>
                {isEditing ? 'Update Property' : 'Add Property'}
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
=======
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={23} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isEditing ? 'Edit Property' : 'Add Property'}</Text>
          <View style={styles.headerRight} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.sectionTitle}>Property Picture</Text>
          <TouchableOpacity style={styles.imagePicker} onPress={chooseImage} activeOpacity={0.8}>
            {imageUri ? <Image source={{ uri: imageUri }} style={styles.previewImage} /> : (
              <View style={styles.imagePlaceholder}>
                <View style={styles.uploadIcon}><Ionicons name="cloud-upload-outline" size={30} color={COLORS.primary} /></View>
                <Text style={styles.uploadTitle}>Upload property picture here</Text>
                <Text style={styles.uploadSubtitle}>Select a picture from your phone</Text>
              </View>
            )}
            <View style={styles.cameraButton}><Ionicons name="camera" size={19} color={COLORS.white} /></View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Property Information</Text>
          <Text style={styles.label}>Property Title *</Text>
          <TextInput style={styles.input} placeholder="e.g. Modern 2 Bedroom Apartment" placeholderTextColor={COLORS.textSecondary} value={title} onChangeText={setTitle} />

          <Text style={styles.label}>Dzongkhag *</Text>
          <TouchableOpacity style={styles.dropdown} onPress={() => setLocationModalVisible(true)}>
            <Ionicons name="location-outline" size={19} color={COLORS.primary} />
            <Text style={styles.dropdownText}>{dzongkhag}</Text>
            <Ionicons name="chevron-down" size={19} color={COLORS.primary} />
          </TouchableOpacity>

          <Text style={styles.label}>Locality / Gewog / Area *</Text>
          <TextInput style={styles.input} placeholder="e.g. Semtokha, Babesa, Changjiji" placeholderTextColor={COLORS.textSecondary} value={locality} onChangeText={setLocality} />
          <Text style={styles.helperText}>Enter the specific neighbourhood or locality within {dzongkhag}.</Text>

          <Text style={styles.label}>Property Type</Text>
          <View style={styles.optionWrap}>{TYPES.map((item) => (
            <TouchableOpacity key={item} style={[styles.optionButton, type === item && styles.optionButtonActive]} onPress={() => setType(item)}>
              <Text style={[styles.optionText, type === item && styles.optionTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}</View>

          <Text style={styles.label}>Monthly Rent (Nu) *</Text>
          <TextInput style={styles.input} placeholder="Enter monthly rent" placeholderTextColor={COLORS.textSecondary} keyboardType="numeric" value={price} onChangeText={setPrice} />

          <View style={styles.twoColumns}>
            <View style={styles.column}><Text style={styles.label}>Bedrooms</Text><TextInput style={styles.input} keyboardType="numeric" value={bedrooms} onChangeText={setBedrooms} placeholder="Bedrooms" /></View>
            <View style={styles.column}><Text style={styles.label}>Bathrooms</Text><TextInput style={styles.input} keyboardType="numeric" value={bathrooms} onChangeText={setBathrooms} placeholder="Bathrooms" /></View>
          </View>

          <Text style={styles.label}>Landlord Name *</Text>
          <TextInput style={styles.input} placeholder="Enter landlord name" placeholderTextColor={COLORS.textSecondary} value={landlord} onChangeText={setLandlord} />
          <Text style={styles.label}>Description</Text>
          <TextInput style={[styles.input, styles.descriptionInput]} placeholder="Describe your property..." placeholderTextColor={COLORS.textSecondary} value={description} onChangeText={setDescription} multiline textAlignVertical="top" />

          <Text style={styles.sectionTitle}>Property Facilities</Text>
          <View style={styles.switchRow}><View style={styles.switchTextContainer}><Ionicons name="car-outline" size={21} color={COLORS.primary} /><Text style={styles.switchLabel}>Parking available</Text></View><Switch value={parking} onValueChange={setParking} trackColor={{ false: '#D1D5DB', true: COLORS.secondary }} thumbColor={COLORS.white} /></View>
          <View style={styles.switchRow}><View style={styles.switchTextContainer}><Ionicons name="bed-outline" size={21} color={COLORS.primary} /><Text style={styles.switchLabel}>Furnished</Text></View><Switch value={furnished} onValueChange={setFurnished} trackColor={{ false: '#D1D5DB', true: COLORS.secondary }} thumbColor={COLORS.white} /></View>
          <View style={styles.switchRow}><View style={styles.switchTextContainer}><Ionicons name="checkmark-circle-outline" size={21} color={COLORS.primary} /><Text style={styles.switchLabel}>Property available</Text></View><Switch value={available} onValueChange={setAvailable} trackColor={{ false: '#D1D5DB', true: COLORS.secondary }} thumbColor={COLORS.white} /></View>

          <TouchableOpacity style={[styles.saveButton, saving && styles.saveButtonDisabled]} onPress={saveProperty} disabled={saving} activeOpacity={0.85}>
            {saving ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.saveButtonText}>{isEditing ? 'Update Property' : 'Add Property'}</Text>}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal visible={locationModalVisible} transparent animationType="slide" onRequestClose={() => setLocationModalVisible(false)}>
        <View style={styles.modalBackdrop}><View style={styles.locationModal}>
          <View style={styles.modalHeader}><Text style={styles.modalTitle}>Select Dzongkhag</Text><TouchableOpacity onPress={() => setLocationModalVisible(false)}><Ionicons name="close" size={24} color={COLORS.text} /></TouchableOpacity></View>
          <ScrollView>{DZONGKHAGS.map((item) => (
            <TouchableOpacity key={item} style={[styles.dzongkhagRow, dzongkhag === item && styles.dzongkhagRowSelected]} onPress={() => { setDzongkhag(item); setLocationModalVisible(false); }}>
              <Text style={[styles.optionText, dzongkhag === item && styles.optionTextActive]}>{item}</Text>
              {dzongkhag === item && <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />}
            </TouchableOpacity>
          ))}</ScrollView>
        </View></View>
      </Modal>
>>>>>>> origin/local-rentbhutan
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
<<<<<<< HEAD
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerRight: {
    width: 38,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 15,
  },
  imagePicker: {
    height: 190,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    overflow: 'hidden',
    backgroundColor: COLORS.backgroundLight,
    marginBottom: 20,
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  uploadTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  uploadSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cameraButton: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
    marginTop: 13,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: COLORS.white,
  },
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  optionButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  optionButtonActive: {
    backgroundColor: COLORS.secondaryLight,
    borderColor: COLORS.primary,
  },
  optionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  optionTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  twoColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  column: {
    flex: 1,
  },
  descriptionInput: {
    minHeight: 105,
  },
  switchRow: {
    minHeight: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  switchTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchLabel: {
    fontSize: 14,
    color: COLORS.text,
  },
  saveButton: {
    height: 52,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },
  saveButtonDisabled: {
    opacity: 0.65,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
=======
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  loadingText: { marginTop: 12, color: COLORS.textSecondary, fontSize: 14 },
  header: { height: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  backButton: { width: 38, height: 38, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  headerRight: { width: 38 },
  content: { padding: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text, marginTop: 12, marginBottom: 15 },
  imagePicker: { height: 190, borderRadius: 15, borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed', overflow: 'hidden', backgroundColor: COLORS.backgroundLight, marginBottom: 20 },
  imagePlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  uploadIcon: { width: 58, height: 58, borderRadius: 29, backgroundColor: COLORS.secondaryLight, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  uploadTitle: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  uploadSubtitle: { fontSize: 12, color: COLORS.textSecondary, marginTop: 5 },
  previewImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  cameraButton: { position: 'absolute', right: 12, bottom: 12, width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginBottom: 8, marginTop: 13 },
  input: { minHeight: 48, borderWidth: 1, borderColor: COLORS.border, borderRadius: 11, paddingHorizontal: 14, paddingVertical: 11, fontSize: 14, color: COLORS.text, backgroundColor: COLORS.white },
  dropdown: { minHeight: 49, borderWidth: 1, borderColor: COLORS.border, borderRadius: 11, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: COLORS.white },
  dropdownText: { flex: 1, color: COLORS.text, fontSize: 14 },
  helperText: { fontSize: 11, color: COLORS.textSecondary, marginTop: 6 },
  optionWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  optionButton: { paddingHorizontal: 15, paddingVertical: 10, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white },
  optionButtonActive: { backgroundColor: COLORS.secondaryLight, borderColor: COLORS.primary },
  optionText: { fontSize: 13, color: COLORS.textSecondary },
  optionTextActive: { color: COLORS.primary, fontWeight: '700' },
  twoColumns: { flexDirection: 'row', gap: 12 },
  column: { flex: 1 },
  descriptionInput: { minHeight: 105 },
  switchRow: { minHeight: 55, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.border },
  switchTextContainer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  switchLabel: { fontSize: 14, color: COLORS.text },
  saveButton: { height: 52, borderRadius: 13, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginTop: 28 },
  saveButtonDisabled: { opacity: 0.65 },
  saveButtonText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.42)' },
  locationModal: { maxHeight: '78%', backgroundColor: COLORS.white, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 13 },
  modalTitle: { fontSize: 19, fontWeight: '700', color: COLORS.text },
  dzongkhagRow: { minHeight: 47, borderBottomWidth: 1, borderBottomColor: '#F0F1F3', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 9 },
  dzongkhagRowSelected: { backgroundColor: COLORS.secondaryLight, borderRadius: 8 },
});
>>>>>>> origin/local-rentbhutan
