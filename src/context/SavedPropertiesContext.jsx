import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { useDatabase } from '../database/DatabaseContext';
const SavedPropertiesContext = createContext(null);
export function SavedPropertiesProvider({ children }) {
 const { database, databaseReady } = useDatabase();
 const [userId,setUserId]=useState(null); const [savedIds,setSavedIds]=useState([]); const [savedLoading,setSavedLoading]=useState(true); const [savedError,setSavedError]=useState(null); const idsRef=useRef([]);
 useEffect(()=>onAuthStateChanged(auth,u=>{setUserId(u?.uid||null);idsRef.current=[];setSavedIds([]);setSavedLoading(true);}),[]);
 useEffect(()=>{let active=true; async function load(){if(!databaseReady||!database||!userId){if(active){setSavedIds([]);idsRef.current=[];setSavedLoading(false);}return;}try{setSavedLoading(true);setSavedError(null);const rows=await database.getAllAsync('SELECT property_id FROM saved_properties WHERE user_id=? ORDER BY created_at DESC',userId);if(active){const ids=rows.map(r=>String(r.property_id));idsRef.current=ids;setSavedIds(ids);}}catch(e){if(active)setSavedError(e);}finally{if(active)setSavedLoading(false);}}load();return()=>{active=false;};},[database,databaseReady,userId]);
 const requireUser=()=>{if(!userId||auth.currentUser?.uid!==userId)throw new Error('Please sign in to save properties.');if(!databaseReady||!database)throw new Error('The database is not ready.');};
 const toggleSaved=useCallback(async propertyId=>{requireUser();const id=String(propertyId);if(idsRef.current.includes(id)){await database.runAsync('DELETE FROM saved_properties WHERE user_id=? AND property_id=?',userId,id);const next=idsRef.current.filter(x=>x!==id);idsRef.current=next;setSavedIds(next);return false;}await database.runAsync('INSERT OR IGNORE INTO saved_properties (user_id,property_id,created_at) VALUES (?,?,?)',userId,id,new Date().toISOString());const next=[...idsRef.current,id];idsRef.current=next;setSavedIds(next);return true;},[database,databaseReady,userId]);
 const removeSaved=useCallback(async id=>{requireUser();await database.runAsync('DELETE FROM saved_properties WHERE user_id=? AND property_id=?',userId,String(id));const next=idsRef.current.filter(x=>x!==String(id));idsRef.current=next;setSavedIds(next);},[database,databaseReady,userId]);
 const isSaved=useCallback(id=>savedIds.includes(String(id)),[savedIds]);
 return <SavedPropertiesContext.Provider value={{savedIds,savedLoading,savedError,toggleSaved,isSaved,removeSaved}}>{children}</SavedPropertiesContext.Provider>;
}
export function useSavedProperties(){const value=useContext(SavedPropertiesContext);if(!value)throw new Error('useSavedProperties must be used inside SavedPropertiesProvider');return value;}
