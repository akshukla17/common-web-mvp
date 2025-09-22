// src/pages/Login.js
import React from "react";
import { Box, Typography } from "@mui/material";
import GoogleLogin from "../components/common/google/GoogleLogin";

function Login() {
    return (
        <Box display="flex" flexDirection="column" alignItems="center" mt={10}>
            <Typography variant="h5" gutterBottom>
                Login
            </Typography>

            {/* Google Login Button */}
            <GoogleLogin />
        </Box>
    );
}

export default Login;
