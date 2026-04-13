

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "foodey-food-delivery.firebaseapp.com",
  projectId: "foodey-food-delivery",
  storageBucket: "foodey-food-delivery.firebasestorage.app",
  messagingSenderId: "866563912039",
  appId: "1:866563912039:web:856679520ea6fd0573ffc2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export {app,auth}