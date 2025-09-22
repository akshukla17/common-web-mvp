// src/services/authService.js
// Handles all Firebase Auth related actions (SignIn, Logout, Observer)

import { signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { auth, googleProvider } from "../config/firebase";

// Google Sign-In
export const signInWithGoogle = async () => {
    try {
        await signInWithPopup(auth, googleProvider);
    } catch (err) {
        console.error("Google login failed", err);
        throw err;
    }
};

// Logout
export const logoutUser = async () => {
    try {
        await signOut(auth);
    } catch (err) {
        console.error("Logout failed", err);
        throw err;
    }
};

// Auth State Observer (subscribe to user changes)
export const subscribeToAuthChanges = (callback) => {
    return onAuthStateChanged(auth, callback);
};
