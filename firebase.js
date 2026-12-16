// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAswC5oLYXQlkv8JBs1mY2S4WzdmrC7YHo",
  authDomain: "brasaburguer-5bf17.firebaseapp.com",
  projectId: "brasaburguer-5bf17",
  storageBucket: "brasaburguer-5bf17.firebasestorage.app",
  messagingSenderId: "337020144840",
  appId: "1:337020144840:web:c46fe34754f8be4e2ee9fd",
  measurementId: "G-CEXCS2040P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);