// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPLoNgh0mHQun3dkcrFxebzz98YyoJOGM",
  authDomain: "dashboard-tarheeb.firebaseapp.com",
  projectId: "dashboard-tarheeb",
  storageBucket: "dashboard-tarheeb.firebasestorage.app",
  messagingSenderId: "966223084756",
  appId: "1:966223084756:web:00ba3d028170f5afde0f41",
  measurementId: "G-3DJQPCR059"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
