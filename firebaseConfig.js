import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVtzEuLqAS7dDiJDvgG5sQAImhJZZ2naY",
  authDomain: "civic-snap-3b0e7.firebaseapp.com",
  projectId: "civic-snap-3b0e7",
  storageBucket: "civic-snap-3b0e7.firebasestorage.app",
  messagingSenderId: "975880512046",
  appId: "1:975880512046:web:12fdb524efbbe3f90535bf",
  measurementId: "G-814CE7RR6J"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
