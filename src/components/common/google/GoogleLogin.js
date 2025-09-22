// src/components/common/google/GoogleLogin.js
// This component renders a Google Sign-In button

import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import { signInWithGoogle } from "../../../services/authService";

function GoogleLogin() {
    const navigate = useNavigate();
    const handleLogin = async () => {
        try {
            await signInWithGoogle();
            navigate("/"); // redirect to home after login
        } catch (err) {
            alert("Google login failed. Check console for details.");
        }
    };

    return (
        <Button variant="contained" color="primary" onClick={handleLogin}>
            Sign in with Google
        </Button>
    );
}

export default GoogleLogin;
