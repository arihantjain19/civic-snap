// script.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔴 YOUR Firebase config (already created earlier)
const firebaseConfig = {
  apiKey: "AIzaSyDVtzEuLqAS7dDiJDvgG5sQAImhJZZ2naY",
  authDomain: "civic-snap-3b0e7.firebaseapp.com",
  projectId: "civic-snap-3b0e7",
  storageBucket: "civic-snap-3b0e7.firebasestorage.app",
  messagingSenderId: "975880512046",
  appId: "1:975880512046:web:12fdb524efbbe3f90535bf",
  measurementId: "G-814CE7RR6J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Handle form submit
document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const issueType = document.getElementById("issueType").value;
  const description = document.getElementById("description").value;

  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    try {
      await addDoc(collection(db, "reports"), {
        type: issueType,
        description: description,
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        status: "Submitted",
        createdAt: new Date()
      });

      alert("✅ Submitted successfully!");
      e.target.reset();

    } catch (error) {
      console.error(error);
      alert("❌ Error submitting report");
    }
  });
});

