// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, serverTimestamp as firebaseServerTimestamp } from "firebase/firestore";

// Firebase config
const firebaseConfig = {

  apiKey: "AIzaSyAoTI9SoPE0OE9fORzpsfA_S70YC70-kGg",

  authDomain: "portal-e5627.firebaseapp.com",

  projectId: "portal-e5627",

  storageBucket: "portal-e5627.firebasestorage.app",

  messagingSenderId: "808679770522",

  appId: "1:808679770522:web:a654e3cb31801e8025d223",

  measurementId: "G-HCBHFR2F6F"

};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export const timestamp = firebaseServerTimestamp;
