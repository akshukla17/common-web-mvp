// src/hooks/useAuth.js
import { useEffect, useState } from "react";
import { subscribeToAuthChanges, logoutUser } from "../services/authService";

export function useAuth() {
    const [user, setUser] = useState(() => {
        const storedUser = sessionStorage.getItem("authUser");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    useEffect(() => {
        const unsubscribe = subscribeToAuthChanges((currentUser) => {
            if (currentUser) {
                const userData = {
                    uid: currentUser.uid,
                    displayName: currentUser.displayName,
                    email: currentUser.email,
                    photoURL: currentUser.photoURL,
                };
                sessionStorage.setItem("authUser", JSON.stringify(userData));
                setUser(userData);
            } else {
                sessionStorage.removeItem("authUser");
                setUser(null);
            }
        });
        return () => unsubscribe();
    }, []);

    const logout = async () => {
        await logoutUser();
        sessionStorage.removeItem("authUser");
        setUser(null);
    };

    return { user, logout };
}
