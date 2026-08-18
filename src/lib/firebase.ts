/**
 * CAFÉ OS — Radar Café IA
 * Firebase Initialization & Config
 * Connects with Firestore and Firebase Auth for real cloud data persistence
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  Auth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  Firestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  enableIndexedDbPersistence,
  Timestamp
} from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

// Applet Firebase Config (Generated during setup)
import appletConfig from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: appletConfig.apiKey || import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBDJOVd5643h_uTIDfm3ClGpddUG16P948",
  authDomain: appletConfig.authDomain || import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "pro-bolso.firebaseapp.com",
  projectId: appletConfig.projectId || import.meta.env.VITE_FIREBASE_PROJECT_ID || "pro-bolso",
  storageBucket: appletConfig.storageBucket || import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "pro-bolso.firebasestorage.app",
  messagingSenderId: appletConfig.messagingSenderId || import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "583418514687",
  appId: appletConfig.appId || import.meta.env.VITE_FIREBASE_APP_ID || "1:583418514687:web:2eed7d38981ceba3ff10ca"
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth: Auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// If firestoreDatabaseId is provided and distinct from default
export const db: Firestore = appletConfig.firestoreDatabaseId && appletConfig.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, appletConfig.firestoreDatabaseId)
  : getFirestore(app);

export const storage: FirebaseStorage = getStorage(app);

// Helper for Google Sign-In with popup
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    console.error("Erro ao autenticar com Google:", error);
    throw error;
  }
};

// Helper for Anonymous Guest Sign-In
export const loginAsGuest = async () => {
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error: any) {
    // If anonymous sign-in is not enabled in Firebase Console (auth/admin-restricted-operation),
    // we handle it cleanly without raising uncaught exceptions
    if (error?.code === 'auth/admin-restricted-operation' || error?.code === 'auth/operation-not-allowed') {
      console.info("Autenticação anônima desativada no Firebase Console. Operando em modo de sessão local.");
      return null;
    }
    console.warn("Aviso ao entrar como visitante:", error?.message || error);
    return null;
  }
};

// Helper for Email/Password Sign-In
export const loginWithEmail = async (email: string, pass: string) => {
  return await signInWithEmailAndPassword(auth, email, pass);
};

// Helper for Email/Password Registration
export const registerWithEmail = async (email: string, pass: string, name: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  if (name && userCredential.user) {
    await updateProfile(userCredential.user, { displayName: name });
  }
  return userCredential;
};

// Helper for Logout
export const logoutFirebase = async () => {
  return await signOut(auth);
};

export {
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp
};

export default app;
