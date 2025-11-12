"use client";

import firebase from "firebase/compat/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getApp, getApps } from "firebase/app";


const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: "hatro-7e9a0.firebaseapp.com",
  projectId: "hatro-7e9a0",
  storageBucket: "hatro-7e9a0.appspot.com",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  measurementId: "G-GZND3KNGFM",
};

// ✅ Prevent "app already exists" errors

const app = getApps()[0] ? getApp() : firebase.initializeApp(firebaseConfig);

export const firebaseApp = app;
export const firebaseAuth = getAuth(app);
export const firebaseDB = getFirestore(app);
