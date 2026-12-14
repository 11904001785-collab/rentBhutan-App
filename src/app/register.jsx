
import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  deleteUser,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

import CustomInput from '../components/CustomInput';
import { auth, db } from '../services/firebase';

export default function Register() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const roleParam = Array.isArray(params.role)
    ? params.role[0]
    : params.role || 'Tenant';

  const role = roleParam.toLowerCase() === 'landlord'
    ? 'landlord'
    : 'tenant';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanPhone ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Missing Information', 'Please complete all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (cleanPhone.length !== 8) {
      Alert.alert(
        'Invalid Phone Number',
        'Enter an 8-digit Bhutan phone number.'
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Weak Password',
        'Password must contain at least 6 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Your passwords do not match.');
      return;
    }

    if (!acceptedTerms) {
      Alert.alert(
        'Terms Required',
        'Please accept the terms and conditions.'
      );
      return;
    }

    let createdUser = null;

    try {
      setLoading(true);

      // Create the Firebase Authentication account.
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );

      createdUser = userCredential.user;

      // Save the user's display name in Firebase Authentication.
      await updateProfile(createdUser, {
        displayName: cleanName,
      });

      // Save the user's information and role in Firestore.
      await setDoc(doc(db, 'users', createdUser.uid), {
        uid: createdUser.uid,
        fullName: cleanName,
        email: cleanEmail,
        phone: `+975${cleanPhone}`,
        role,
        emailVerified: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // Sign out so the user can log in using the new account.
      await signOut(auth);

      Alert.alert(
        'Registration Successful',
        'Your RentBhutan account has been created. You can now log in using your email address and password.',
        [
          {
            text: 'Go to Login',
            onPress: () =>
              router.replace({
                pathname: '/login',
                params: {
                  role: role === 'landlord' ? 'Landlord' : 'Tenant',
                },
              }),
          },
        ]
      );
    } catch (error) {
      console.error('Registration error:', error);

      // Compensating action: do not leave an Auth account without its Firestore profile.
      let cleanupSucceeded = false;
      if (createdUser && auth.currentUser?.uid === createdUser.uid) {
        try {
          await deleteUser(createdUser);
          cleanupSucceeded = true;
        } catch (cleanupError) {
          console.error('Could not roll back incomplete Firebase account:', cleanupError);
          try { await signOut(auth); } catch (signOutError) { console.error('Sign-out failed:', signOutError); }
        }
      }

      let message = 'Unable to create your account. Please try again.';

      switch (error.code) {
        case 'auth/email-already-in-use':
          message = 'This email address is already registered. Please log in.';
          break;
        case 'auth/invalid-email':
          message = 'Please enter a valid email address.';
          break;
        case 'auth/weak-password':
          message = 'Your password is too weak. Use at least 6 characters.';
          break;
        case 'auth/network-request-failed':
          message = 'Network error. Check your internet connection.';
          break;
        case 'permission-denied':
        case 'firestore/permission-denied':
          message = createdUser
            ? (cleanupSucceeded ? 'Firestore could not save your profile. The incomplete Firebase account was rolled back. Check your Firestore security rules and try again.' : 'Firebase created the account, but its profile could not be saved and automatic rollback failed. Do not register again yet; check Firebase Authentication and Firestore for this email.')
            : 'Firestore access was denied. Please check your database security rules.';
          break;
        default:
          if (createdUser) {
            message = cleanupSucceeded ? 'Registration could not be completed. The incomplete account was removed; please try again after checking your connection.' : 'Registration may have created an incomplete account. Do not retry yet; check Firebase Authentication and Firestore first.';
          }
      }

      Alert.alert('Registration Failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            disabled={loading}
          >
            <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
          </TouchableOpacity>

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Register as a {role} on RentBhutan
          </Text>

          <CustomInput
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            autoCapitalize="words"
          />

          <CustomInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Phone Number</Text>

          <View style={styles.phoneContainer}>
            <Text style={styles.countryCode}>+975</Text>
            <View style={styles.phoneDivider} />

            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={(value) =>
                setPhone(value.replace(/[^0-9]/g, '').slice(0, 8))
              }
              placeholder="Enter 8-digit number"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              maxLength={8}
            />
          </View>

          <CustomInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            secureTextEntry
          />

          <CustomInput
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter your password"
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
            disabled={loading}
          >
            <Ionicons
              name={acceptedTerms ? 'checkbox' : 'square-outline'}
              size={22}
              color={acceptedTerms ? '#2B5B9E' : '#777777'}
            />

            <Text style={styles.termsText}>
              I agree to the Terms and Conditions
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.registerButton, loading && styles.disabledButton]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.registerButtonText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <View style={styles.loginRow}>
            <Text style={styles.normalText}>
              Already have an account?{' '}
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/login',
                  params: {
                    role: role === 'landlord' ? 'Landlord' : 'Tenant',
                  },
                })
              }
              disabled={loading}
            >
              <Text style={styles.linkText}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 32,
  },
  backButton: {
    marginBottom: 25,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 7,
    marginBottom: 28,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  phoneContainer: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  countryCode: {
    fontSize: 15,
    color: '#333333',
    fontWeight: '600',
  },
  phoneDivider: {
    width: 1,
    height: 25,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 12,
  },
  phoneInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#1A1A1A',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  termsText: {
    color: '#555555',
    fontSize: 13,
    marginLeft: 9,
  },
  registerButton: {
    height: 52,
    backgroundColor: '#2B5B9E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.65,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  normalText: {
    color: '#6B7280',
    fontSize: 14,
  },
  linkText: {
    color: '#2B5B9E',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
