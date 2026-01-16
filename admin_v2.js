import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// SAME CONFIG AS USER SIDE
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
const db = getFirestore(app);

const reportsDiv = document.getElementById("reports");

if (!reportsDiv) {
  console.error("❌ reports div not found in admin.html");
}

// READ FROM SAME COLLECTION
const snapshot = await getDocs(collection(db, "reports"));

if (snapshot.empty) {
  reportsDiv.innerHTML = "<p>No reports found</p>";
}

snapshot.forEach(doc => {
  const d = doc.data();
  reportsDiv.innerHTML += `
    <div style="border:1px solid #ddd;padding:10px;margin:10px;">
      <b>Type:</b> ${d.type}<br>
      <b>Description:</b> ${d.description}<br>
      <b>Lat:</b> ${d.lat}<br>
      <b>Lng:</b> ${d.lng}<br>
      <b>Status:</b> ${d.status}
    </div>
  `;
});

