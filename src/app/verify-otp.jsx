import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,

  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function VerifyOTP() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const otpInputRef = useRef(null);

  const role = Array.isArray(params.role)
    ? params.role[0]
    : params.role || 'Tenant';

  const email = Array.isArray(params.email)
    ? params.email[0]
    : params.email || '';

  const purpose = Array.isArray(params.purpose)
    ? params.purpose[0]
    : params.purpose || 'register';

  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const handleResend = () => {
    if (seconds > 0) {
      return;
    }

    setOtp('');
    setSeconds(30);

    Alert.alert(
      'Demo Feature',
      'OTP resend will be connected to the backend later.'
    );
  };

  const handleVerify = () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter all 6 digits.');
      return;
    }

    if (purpose === 'register') {
      Alert.alert(
        'Registration Demo',
        'Your verification screen is working. Actual OTP verification and account creation will be connected later.',
        [
          {
            text: 'Continue to Login',
            onPress: () =>
              router.replace({
                pathname: '/login',
                params: { role },
              }),
          },
        ]
      );
    } else {
      router.replace({
        pathname: '/reset-password',
        params: { role, email },
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
        </TouchableOpacity>

        <View style={styles.iconContainer}>
          <Ionicons name="mail-outline" size={36} color="#2B5B9E" />
        </View>

        <Text style={styles.title}>Verify Your Email</Text>

        <Text style={styles.subtitle}>
          Enter the 6-digit verification code for:
        </Text>

        <Text style={styles.email}>{email}</Text>

        <TouchableOpacity
          activeOpacity={1}
          style={styles.otpArea}
          onPress={() => otpInputRef.current?.focus()}
        >
          <View style={styles.otpBoxes}>
            {Array.from({ length: 6 }).map((_, index) => (
              <View key={index} style={styles.otpBox}>
                <Text style={styles.otpDigit}>
                  {otp[index] || ''}
                </Text>
              </View>
            ))}
          </View>

          <TextInput
            ref={otpInputRef}
            value={otp}
            onChangeText={(value) =>
              setOtp(value.replace(/[^0-9]/g, '').slice(0, 6))
            }
            keyboardType="number-pad"
            maxLength={6}
            style={styles.hiddenInput}
            caretHidden
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={handleVerify}
        >
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          {seconds > 0 ? (
            <Text style={styles.resendText}>
              Resend code in 00:{String(seconds).padStart(2, '0')}
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendLink}>Resend Code</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.demoNote}>
          Demo mode: any six digits will be accepted.
        </Text>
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
    textAlign: 'center',
    marginTop: 12,
  },
  email: {
    fontSize: 14,
    color: '#2B5B9E',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 35,
  },
  otpArea: {
    height: 65,
    justifyContent: 'center',
    marginBottom: 30,
  },
  otpBoxes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpBox: {
    width: 43,
    height: 52,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  otpDigit: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  hiddenInput: {
    position: 'absolute',
    width: '100%',
    height: 60,
    opacity: 0.02,
    zIndex: 2,
    color: 'transparent',
  },
  verifyButton: {
    height: 52,
    backgroundColor: '#2B5B9E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: 25,
  },
  resendText: {
    color: '#6B7280',
    fontSize: 14,
  },
  resendLink: {
    color: '#2B5B9E',
    fontWeight: 'bold',
    fontSize: 14,
  },
  demoNote: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 35,
  },
});