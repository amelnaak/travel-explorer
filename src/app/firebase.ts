
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBO0Qq-LfWiR68BR40sBZtenotKbeemP5U",
  authDomain: "my-travel-guide-fee89.firebaseapp.com",
  projectId: "my-travel-guide-fee89",
  storageBucket: "my-travel-guide-fee89.firebasestorage.app",
  messagingSenderId: "322322362470",
  appId: "1:322322362470:web:98016d4a7f9c8aa02f3da7"
};

export const firebaseApp = initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);

export const db = getFirestore(firebaseApp);
