import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { sendPasswordResetEmail } from 'firebase/auth';

import CustomInput from '../components/CustomInput';
import { auth } from '../services/firebase';

export default function ForgotPassword() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const role = Array.isArray(params.role)
    ? params.role[0]
    : params.role || 'Tenant';

  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);

  const handleSendResetEmail = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!normalizedEmail) {
      Alert.alert('Missing Email', 'Enter the email address linked to your account.');
      return;
    }

    if (!emailPattern.test(normalizedEmail)) {
      Alert.alert('Invalid Email', 'Enter a valid email address.');
      return;
    }

    if (sending) return;

    try {
      setSending(true);

      await sendPasswordResetEmail(auth, normalizedEmail);

      Alert.alert(
        'Reset Email Sent',
        'If an account is registered with this email, Firebase has sent a password-reset link. Open the email and follow the link to choose a new password.',
        [
          {
            text: 'Back to Login',
            onPress: () =>
              router.replace({
                pathname: '/login',
                params: { role },
              }),
          },
        ]
      );
    } catch (error) {
      let message = 'Unable to send the reset email. Check your connection and try again.';

      switch (error?.code) {
        case 'auth/invalid-email':
          message = 'The email address is not valid.';
          break;
        case 'auth/user-not-found':
          // Keep the message generic to avoid revealing whether an account exists.
          message = 'If an account is registered with this email, a reset link will be sent.';
          break;
        case 'auth/too-many-requests':
          message = 'Too many attempts. Wait a while before trying again.';
          break;
        case 'auth/network-request-failed':
          message = 'A network error occurred. Check your internet connection.';
          break;
        case 'auth/operation-not-allowed':
          message = 'Password reset is not enabled for this Firebase project. Enable the Email/Password provider in Firebase Authentication.';
          break;
        default:
          console.error('Password reset email failed:', error);
      }

      Alert.alert('Password Reset', message);
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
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
            disabled={sending}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
          </TouchableOpacity>

          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed-outline" size={35} color="#2B5B9E" />
          </View>

          <Text style={styles.title}>Forgot Password?</Text>

          <Text style={styles.subtitle}>
            Enter your registered email address. We will send you a secure
            password-reset link.
          </Text>

          <CustomInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your registered email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity
            style={[styles.button, sending && styles.buttonDisabled]}
            onPress={handleSendResetEmail}
            disabled={sending}
            accessibilityRole="button"
          >
            {sending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Send Reset Link</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() =>
              router.replace({
                pathname: '/login',
                params: { role },
              })
            }
            disabled={sending}
          >
            <Text style={styles.loginLinkText}>Back to Login</Text>
          </TouchableOpacity>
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
  keyboard: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingVertical: 24,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 25,
    left: 25,
    zIndex: 1,
    padding: 6,
  },
  iconContainer: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#EEF3FA',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  button: {
    minHeight: 52,
    backgroundColor: '#2B5B9E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginLink: {
    alignSelf: 'center',
    padding: 14,
    marginTop: 10,
  },
  loginLinkText: {
    color: '#2B5B9E',
    fontSize: 14,
    fontWeight: '600',
  },
});
