import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { useDatabase } from '../database/DatabaseContext';

const ProfileContext = createContext(null);
const EMPTY = { fullName: '', email: '', phone: '', avatar: null, role: 'tenant' };

export function ProfileProvider({ children }) {
  const { database, databaseReady } = useDatabase();
  const [profile, setProfile] = useState(EMPTY);
  const [userId, setUserId] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);

  useEffect(() => {
    let active = true;
    const stop = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      setUserId(user?.uid || null); setProfile(EMPTY); setProfileError(null);
      if (!user) { setProfileLoading(false); return; }
      setProfileLoading(true);
      try {
        const snapshot = await getDoc(doc(db, 'users', user.uid));
        if (!snapshot.exists()) throw new Error('Your account profile is missing. Please contact support before continuing.');
        const data = snapshot.data();
        const cached = databaseReady && database ? await database.getFirstAsync('SELECT avatar FROM users WHERE id = ?', user.uid) : null;
        const next = { fullName: data.fullName || user.displayName || '', email: data.email || user.email || '', phone: data.phone || '', avatar: cached?.avatar || null, role: data.role === 'landlord' ? 'landlord' : 'tenant' };
        if (active) setProfile(next);
        if (databaseReady && database) {
          const now = new Date().toISOString();
          await database.runAsync(`INSERT INTO users (id,full_name,email,phone,avatar,role,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET full_name=excluded.full_name,email=excluded.email,phone=excluded.phone,avatar=excluded.avatar,role=excluded.role,updated_at=excluded.updated_at`, user.uid, next.fullName, next.email, next.phone, next.avatar, next.role, now, now);
        }
      } catch (e) { console.error('Profile load failed:', e); if (active) setProfileError(e); }
      finally { if (active) setProfileLoading(false); }
    });
    return () => { active = false; stop(); };
  }, [database, databaseReady]);

  const updateProfile = useCallback(async (updates) => {
    const user = auth.currentUser;
    if (!user || user.uid !== userId) throw new Error('Please sign in again to update your profile.');
    if (!databaseReady || !database) throw new Error('The database is not ready. Please try again.');
    // Email changes require Firebase re-authentication; keep the authenticated email immutable here.
    if (updates.email && updates.email.trim().toLowerCase() !== (user.email || '').toLowerCase()) throw new Error('Email changes require a separate verified email-change process.');
    const next = { ...profile, ...updates, email: user.email || profile.email, role: profile.role };
    await updateDoc(doc(db, 'users', user.uid), { fullName: next.fullName || '', phone: next.phone || '', updatedAt: serverTimestamp() });
    const now = new Date().toISOString();
    await database.runAsync(`INSERT INTO users (id,full_name,email,phone,avatar,role,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET full_name=excluded.full_name,phone=excluded.phone,avatar=excluded.avatar,updated_at=excluded.updated_at`, user.uid, next.fullName || '', next.email || '', next.phone || '', next.avatar || null, next.role, now, now);
    setProfile(next); return next;
  }, [database, databaseReady, profile, userId]);

  return <ProfileContext.Provider value={{ profile, userId, updateProfile, profileLoading, profileError }}>{children}</ProfileContext.Provider>;
}
export function useProfile() { const value = useContext(ProfileContext); if (!value) throw new Error('useProfile must be used inside ProfileProvider'); return value; }
