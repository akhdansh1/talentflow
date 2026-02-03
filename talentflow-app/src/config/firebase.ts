import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// TODO: Replace with your actual Firebase config
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWGbNktonuVKSkb6aeb2fDaHZ7JhWzkFU",
  authDomain: "talentflow-11ace.firebaseapp.com",
  projectId: "talentflow-11ace",
  storageBucket: "talentflow-11ace.firebasestorage.app",
  messagingSenderId: "641021970552",
  appId: "1:641021970552:web:db5b23f4db807951bb858d",
  measurementId: "G-NTER5J3T5D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
