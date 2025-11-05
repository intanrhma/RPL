// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWh2Q9G5RXFXZaWMTz399S89sQakOkCpU",
  authDomain: "form-input-nilai-mahasis-fd503.firebaseapp.com",
  projectId: "form-input-nilai-mahasis-fd503",
  storageBucket: "form-input-nilai-mahasis-fd503.appspot.com",
  messagingSenderId: "715488641399",
  appId: "1:715488641399:web:1d09229c3a10dc8d28e172",
  measurementId: "G-FVVKD4C8DY"
};

// Inisialisasi Firebase dan Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firestore berhasil diinisialisasi:", db);
export { db };
