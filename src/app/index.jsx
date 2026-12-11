import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,

} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Index() {
  const router = useRouter();

  const selectRole = (role) => {
    router.push({
      pathname: '/login',
      params: { role },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Ionicons name="home" size={42} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>RentBhutan</Text>
        <Text style={styles.subtitle}>
          Find a place. Feel at home.
        </Text>

        <Text style={styles.question}>How would you like to continue?</Text>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => selectRole('Tenant')}
        >
          <View style={styles.iconBox}>
            <Ionicons name="search-outline" size={28} color="#2B5B9E" />
          </View>

          <View style={styles.roleText}>
            <Text style={styles.roleTitle}>I am a Tenant</Text>
            <Text style={styles.roleDescription}>
              Find and rent a suitable place.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color="#777777" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => selectRole('Landlord')}
        >
          <View style={styles.iconBox}>
            <Ionicons name="business-outline" size={28} color="#2B5B9E" />
          </View>

          <View style={styles.roleText}>
            <Text style={styles.roleTitle}>I am a Landlord</Text>
            <Text style={styles.roleDescription}>
              List and manage your properties.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color="#777777" />
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        RentBhutan © 2026
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  logoContainer: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#2B5B9E',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 42,
  },
  question: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 18,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F3F5',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleText: {
    flex: 1,
    marginLeft: 14,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  roleDescription: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 12,
    marginBottom: 20,
  },
});