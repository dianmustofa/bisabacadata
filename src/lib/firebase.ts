import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBwa41EN-N0KkHexeLMri_09-LYtxBuST0",
  authDomain: "bisabacadata.firebaseapp.com",
  projectId: "bisabacadata",
  storageBucket: "bisabacadata.firebasestorage.app",
  messagingSenderId: "736148171922",
  appId: "1:736148171922:web:9e385acd7748abaa23ca4b",
  //   measurementId: "G-P8GMPYC96H",
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
