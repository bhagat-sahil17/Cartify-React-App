import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getDatabase, ref, set, get, push, child, remove } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB0WQSpb4QZuoJSf2BilvZI5DYjoRPxxwA",
  authDomain: "ecomappscrach.firebaseapp.com",
  databaseURL: "https://ecomappscrach-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ecomappscrach",
  storageBucket: "ecomappscrach.firebasestorage.app",
  messagingSenderId: "258381478914",
  appId: "1:258381478914:web:f1bfb7b87b84dd3da1bb1b",
  measurementId: "G-KTY98B4D8K"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getDatabase(app);

export { auth, provider, signInWithPopup, signOut, db, ref, set, get, push, child, remove };
