// firebaseConfig.js
// copy the values from your Firebase console and/or expo's web config section

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDoUcJ6IMznXFbUIaLgaiogXwxJUtSbMF8",
  authDomain: "fitness-a3cae.firebaseapp.com",
  projectId: "fitness-a3cae",
  storageBucket: "fitness-a3cae.firebasestorage.app",
  messagingSenderId: "893080989536",
  appId: "1:893080989536:web:559e46308c5a48b638b805",
  measurementId: "G-0DWWL5WLVG"
};

// initialize once
const app = initializeApp(firebaseConfig);

// exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;