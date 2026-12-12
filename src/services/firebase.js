import { initializeApp, getApp, getApps } from 'firebase/app';

import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase project configuration
const firebaseConfig = {
  apiKey: 'AIzaSyBKXOA8Ij4zd4-QCMo10kHHogJDccThJrY',
  authDomain: 'rentbhutan-e0df3.firebaseapp.com',
  projectId: 'rentbhutan-e0df3',
  storageBucket: 'rentbhutan-e0df3.firebasestorage.app',
  messagingSenderId: '420414872345',
  appId: '1:420414872345:web:1f6c7ecf5983adf962c388',
};

// Initialize Firebase only once
const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig);

// Initialize Authentication with persistent storage
let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

// Initialize Cloud Firestore
const db = getFirestore(app);

export { app, auth, db };