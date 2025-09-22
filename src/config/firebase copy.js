// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// find and update this values from your firebase console
//then rename this file ==> firebase.js. google authentication will start working for you.
const firebaseConfig = {
    apiKey: "custom value",
    authDomain: "correct value",
    projectId: "correct value",
    storageBucket: "correct value",
    messagingSenderId: "correct value",
    appId: "correct value",
    measurementId: "correct value"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
