
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import { COLORS } from '../constants/colors';
import { useProfile } from '../context/ProfileContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const role = params.role === 'landlord' ? 'landlord' : 'tenant';

  const { profile, updateProfile } = useProfile();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [avatar, setAvatar] = useState(profile.avatar);

  useEffect(() => {
    setFullName(profile.fullName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setAvatar(profile.avatar);
  }, [profile]);

  const choosePhoto = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow photo library access to choose a profile picture.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setAvatar(result.assets[0].uri);
    }
  };

  const saveProfile = async () => {
    if (!fullName.trim()) {
      Alert.alert('Missing information', 'Please enter your full name.');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Missing information', 'Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    if (!phone.trim()) {
      Alert.alert('Missing information', 'Please enter your phone number.');
      return;
    }

    try {
      await updateProfile({ fullName: fullName.trim(), phone: phone.trim(), avatar });
      Alert.alert('Profile updated', 'Your profile has been updated on this account.', [{ text: 'OK', onPress: () => router.replace({ pathname: '/profile', params: { role } }) }]);
    } catch (error) {
      Alert.alert('Unable to update profile', error.message || 'Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'right', 'bottom', 'left']}>
      <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={COLORS.text}
            />
          </TouchableOpacity>

          <Text style={styles.heading}>Edit Profile</Text>
          <View style={styles.headerSpace} />
        </View>

        <TouchableOpacity
          style={styles.avatarWrapper}
          onPress={choosePhoto}
          activeOpacity={0.8}
        >
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons
                name="person"
                size={48}
                color={COLORS.primary}
              />
            </View>
          )}

          <View style={styles.cameraButton}>
            <Ionicons
              name="camera"
              size={18}
              color={COLORS.white}
            />
          </View>
        </TouchableOpacity>

        <Text style={styles.photoHint}>Change profile picture</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="person-outline"
              size={19}
              color={COLORS.textSecondary}
            />
            <TextInput
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor={COLORS.textSecondary}
              autoCapitalize="words"
            />
          </View>

          <Text style={styles.label}>Email Address (read-only)</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={19}
              color={COLORS.textSecondary}
            />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              editable={false}
              placeholder="Email address is managed by Firebase"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="call-outline"
              size={19}
              color={COLORS.textSecondary}
            />
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="+975-XXXXXXXX"
              placeholderTextColor={COLORS.textSecondary}
              keyboardType="phone-pad"
            />
          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveProfile}
            activeOpacity={0.85}
          >
            <Text style={styles.saveButtonText}>Change</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F8FA' },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  headerSpace: {
    width: 40,
  },
  avatarWrapper: {
    alignSelf: 'center',
    position: 'relative',
  },
  avatar: {
    width: 115,
    height: 115,
    borderRadius: 58,
  },
  avatarPlaceholder: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraButton: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoHint: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 12,
    marginBottom: 24,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 9,
    marginTop: 18,
  },
  inputContainer: {
    minHeight: 53,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: COLORS.white,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 12,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    minHeight: 53,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 38,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
