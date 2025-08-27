import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// You can get this from your Firebase console.
// Import the functions you need from the SDKs you need
export const firebaseConfig = {
  apiKey: "AIzaSyArN12u4tjyKxxQpAQTJo8Yu5ydTmVw2lA",
  authDomain: "my-messanger-app-ff6dc.firebaseapp.com",
  projectId: "my-messanger-app-ff6dc",
  storageBucket: "my-messanger-app-ff6dc.firebasestorage.app",
  messagingSenderId: "1087093498804",
  appId: "1:1087093498804:web:f76dde6c80f8b4850e48e1"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
