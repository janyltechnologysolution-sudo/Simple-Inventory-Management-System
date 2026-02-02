// js/firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyCYGdBOfQhwjwsjB58WgDJrVcqBAHlCUC4",
  authDomain: "simple-inventory-managem-6810a.firebaseapp.com",
  projectId: "simple-inventory-managem-6810a",
  storageBucket: "simple-inventory-managem-6810a.firebasestorage.app",
  messagingSenderId: "1034087619398",
  appId: "1:1034087619398:web:2ba4cbb6432fb4e8512347",
  measurementId: "G-C0F07T3QT8"
};

// Initialize Firebase (compat mode)
firebase.initializeApp(firebaseConfig);

// Correct way with compat libraries
const auth = firebase.auth();
const db = firebase.firestore();

// Enable Offline Persistence
db.enablePersistence()
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      console.log("Persistence failed: Multiple tabs open");
    } else if (err.code == 'unimplemented') {
      console.log("Persistence not supported by browser");
    }
  });

// Export to window so other files can use
window.auth = auth;
window.db = db;
window.firebaseConfig = firebaseConfig;

console.log("Firebase initialized successfully");