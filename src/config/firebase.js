import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDmfRtvE85MOb7cV_qGzMtcsWafDkzkqkc",
  authDomain: "pitchcraft-183f7.firebaseapp.com",
  projectId: "pitchcraft-183f7",
  storageBucket: "pitchcraft-183f7.firebasestorage.app",
  messagingSenderId: "733067848171",
  appId: "1:733067848171:web:379d6212809489cfa691ae",
  measurementId: "G-TTZ0HJLCR1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
