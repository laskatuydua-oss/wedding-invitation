import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATURqo-ztWEXnsUIVh2D13VMQ0tX0pqvQ",
  authDomain: "wedding-invitation-354b8.firebaseapp.com",
  projectId: "wedding-invitation-354b8",
  storageBucket: "wedding-invitation-354b8.appspot.com",
  messagingSenderId: "440492791826",
  appId: "1:440492791826:web:5af1013b26deb74b8d20cb",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
