import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: "hatro-7e9a0.firebaseapp.com",
  projectId: "hatro-7e9a0",
  storageBucket: "hatro-7e9a0.appspot.com",
  messagingSenderId: "670407759213",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  measurementId: "G-GZND3KNGFM",
};

// Singleton init
const app = getApps()[0] || initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);