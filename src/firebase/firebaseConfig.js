// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvk_W0bJqYYCo2SiHwYR8cMqcFmCLS3SM",
  authDomain: "grocermate-e5187.firebaseapp.com",
  databaseURL: "https://grocermate-e5187-default-rtdb.firebaseio.com",
  projectId: "grocermate-e5187",
  storageBucket: "grocermate-e5187.firebasestorage.app",
  messagingSenderId: "169949451673",
  appId: "1:169949451673:web:130bd150e8f8aac46eaf08",
  measurementId: "G-MFN0CYZ6HK",
}

// Initialize Firebase
let app, auth, db

try {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)

  // Log initialization success
  console.log("Firebase initialized successfully")
} catch (error) {
  console.error("Firebase initialization error:", error)
}

export { app, auth, db }
