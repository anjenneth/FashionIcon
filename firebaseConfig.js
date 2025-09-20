import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAf4j9VHYcbk_0YnsCmSRfLj2XMXyQzgfA",
  authDomain: "fashion-icon-d42f5.firebaseapp.com",
  projectId: "fashion-icon-d42f5",
  storageBucket: "fashion-icon-d42f5.firebasestorage.app",
  messagingSenderId: "35302033561",
  appId: "1:35302033561:web:86c2fbe0837b039e70d008"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore(app);
