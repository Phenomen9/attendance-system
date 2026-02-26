import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAPRn4xi6Ur7VZjEpZyZEZR8F0J6q-HP58",
  authDomain: "attendancedashboard-270c0.firebaseapp.com",
  projectId: "attendancedashboard-270c0",
  storageBucket: "attendancedashboard-270c0.appspot.com",
  messagingSenderId: "38361938898",
  appId: "1:38361938898:web:1a835dba58870b4ff9260b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);