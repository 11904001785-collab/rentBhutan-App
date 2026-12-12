<<<<<<< HEAD
=======

>>>>>>> origin/local-rentbhutan
import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Text,
  StyleSheet,
  TouchableOpacity,
<<<<<<< HEAD

  ScrollView,
  Alert,
  Image,
=======
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
>>>>>>> origin/local-rentbhutan
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
<<<<<<< HEAD
import CustomInput from '../components/CustomInput';
=======
import {
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import CustomInput from '../components/CustomInput';
import { auth, db } from '../services/firebase';
>>>>>>> origin/local-rentbhutan

export default function Login() {
  const router = useRouter();
  const params = useLocalSearchParams();

<<<<<<< HEAD
  const role = Array.isArray(params.role)
    ? params.role[0]
    : params.role || 'Tenant';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Information', 'Please enter your email and password.');
      return;
    }

    if (role === 'Landlord') {
      router.replace('/landlord-home');
    } else {
      router.replace('/tenant-home');
=======
  const roleParam = Array.isArray(params.role)
    ? params.role[0]
    : params.role || 'Tenant';

  const selectedRole =
    roleParam.toLowerCase() === 'landlord' ? 'landlord' : 'tenant';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert(
        'Missing Information',
        'Please enter your email and password.'
      );
      return;
    }

    try {
      setLoading(true);

      // Authenticate with Firebase using email and password.
      // Email verification is not required.
      const userCredential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );

      const user = userCredential.user;

      // Retrieve the user's saved profile and role from Firestore.
      const userDocument = await getDoc(doc(db, 'users', user.uid));

      if (!userDocument.exists()) {
        await signOut(auth);

        Alert.alert(
          'Profile Not Found',
          'Your account exists, but your RentBhutan profile could not be found. Please contact support.'
        );
        return;
      }

      const userData = userDocument.data();
      const accountRole = String(userData.role || '').toLowerCase();

      if (accountRole !== 'tenant' && accountRole !== 'landlord') {
        await signOut(auth);

        Alert.alert(
          'Invalid Account',
          'Your account has an invalid user role. Please contact support.'
        );
        return;
      }

      // Navigate according to the role stored in Firestore.
      if (accountRole === 'landlord') {
        router.replace('/landlord-home');
      } else {
        router.replace('/tenant-home');
      }
    } catch (error) {
      console.error('Login error:', error);

      let message = 'Unable to log in. Please try again.';

      switch (error.code) {
        case 'auth/invalid-email':
          message = 'Please enter a valid email address.';
          break;
        case 'auth/invalid-credential':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          message = 'Incorrect email or password.';
          break;
        case 'auth/user-disabled':
          message = 'This account has been disabled.';
          break;
        case 'auth/too-many-requests':
          message = 'Too many attempts. Please try again later.';
          break;
        case 'auth/network-request-failed':
          message = 'Network error. Check your internet connection.';
          break;
        case 'permission-denied':
        case 'firestore/permission-denied':
          message =
            'Firestore access was denied. Please check your database security rules.';
          break;
      }

      Alert.alert('Login Failed', message);
    } finally {
      setLoading(false);
>>>>>>> origin/local-rentbhutan
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
<<<<<<< HEAD
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#1A1A1A" />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <Ionicons name="home" size={35} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Login to your RentBhutan account
        </Text>

        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{role} Account</Text>
        </View>

        <CustomInput
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
        />

        <CustomInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.forgotButton}
          onPress={() =>
            router.push({
              pathname: '/forgot_password',
              params: { role },
            })
          }
        >
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.registerRow}>
          <Text style={styles.normalText}>Don't have an account? </Text>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/register',
                params: { role },
              })
            }
          >
            <Text style={styles.linkText}>Register</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.divider} />
        </View>

        <TouchableOpacity
          style={styles.socialButton}
          onPress={() =>
            Alert.alert(
              'Google Login',
              'Google authentication will be connected when we configure the backend.'
            )
          }
        >
          <Image
            source={{
                  uri: 'https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png',
                }}
            style={styles.googleLogo}
            resizeMode="contain"
          />
          <Text style={styles.socialText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.socialButton}
          onPress={() =>
            Alert.alert(
              'Facebook Login',
              'Facebook authentication will be integrated later.'
            )
          }
        >
          <Ionicons name="logo-facebook" size={21} color="#1877F2" />
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </TouchableOpacity>
      </ScrollView>
          </KeyboardAvoidingView>
=======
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

          <View style={styles.logoContainer}>
            <Ionicons name="home" size={35} color="#FFFFFF" />
          </View>

          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Login to your RentBhutan account
          </Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>
              {selectedRole === 'landlord' ? 'Landlord' : 'Tenant'} Account
            </Text>
          </View>

          <CustomInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <CustomInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() =>
              router.push({
                pathname: '/forgot_password',
                params: {
                  role: selectedRole === 'landlord' ? 'Landlord' : 'Tenant',
                },
              })
            }
            disabled={loading}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginButton, loading && styles.disabledButton]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.registerRow}>
            <Text style={styles.normalText}>
              Don't have an account?{' '}
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/register',
                  params: {
                    role: selectedRole === 'landlord' ? 'Landlord' : 'Tenant',
                  },
                })
              }
              disabled={loading}
            >
              <Text style={styles.linkText}>Register</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.divider} />
          </View>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert(
                'Google Login',
                'Google authentication will be integrated in a later step.'
              )
            }
            disabled={loading}
          >
            <Image
              source={{
                uri: 'https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png',
              }}
              style={styles.googleLogo}
              resizeMode="contain"
            />
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert(
                'Facebook Login',
                'Facebook authentication will be integrated in a later step.'
              )
            }
            disabled={loading}
          >
            <Ionicons name="logo-facebook" size={21} color="#1877F2" />
            <Text style={styles.socialText}>Continue with Facebook</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
>>>>>>> origin/local-rentbhutan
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
  logoContainer: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: '#2B5B9E',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 20,
  },
  roleBadge: {
    alignSelf: 'center',
    backgroundColor: '#EAF0F8',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 28,
  },
  roleText: {
    color: '#2B5B9E',
    fontWeight: '600',
    fontSize: 13,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -5,
    marginBottom: 22,
  },
  forgotText: {
    color: '#2B5B9E',
    fontSize: 13,
    fontWeight: '600',
  },
  loginButton: {
    height: 52,
    backgroundColor: '#2B5B9E',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
<<<<<<< HEAD
=======
  disabledButton: {
    opacity: 0.65,
  },
>>>>>>> origin/local-rentbhutan
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerRow: {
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
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  orText: {
    marginHorizontal: 12,
    color: '#9CA3AF',
    fontSize: 12,
  },
  socialButton: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  googleLogo: {
    width: 21,
    height: 21,
  },
  socialText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },
<<<<<<< HEAD
});
=======
});
>>>>>>> origin/local-rentbhutan
