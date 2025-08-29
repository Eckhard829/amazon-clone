import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
    apiKey: "AIzaSyA7FbOpX4AU3AesmJ8LviwQ87vvxI30FOk",
    authDomain: "zaio--clone-e981c.firebaseapp.com",
    projectId: "zaio--clone-e981c",
    storageBucket: "zaio--clone-e981c.firebasestorage.app",
    messagingSenderId: "840583872528",
    appId: "1:840583872528:web:7e2c50383486cf43e9ca95",
    measurementId: "G-J3KS2G7MLP"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
