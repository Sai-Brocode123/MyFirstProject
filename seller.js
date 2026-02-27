import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Tabs,
  Tab,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage() {
  const [tab, setTab] = useState(0);

  // Form states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    category: "",
    contact: "",
    altContact: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  // Handle inputs
  const handleLoginChange = (e) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  const handleSignupChange = (e) =>
    setSignupData({ ...signupData, [e.target.name]: e.target.value });

  // Validation for Login
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginData.email.includes("@")) {
      alert("Invalid Email");
      return;
    }
    console.log("Login Data:", loginData);
    alert("Login Successful!");
  };

  // Validation for Signup
  const handleSignupSubmit = (e) => {
    e.preventDefault();

    if (!signupData.email.includes("@")) {
      alert("Invalid Email");
      return;
    }
    if (signupData.contact.length !== 10) {
      alert("Contact Number must be 10 digits");
      return;
    }
    if (signupData.altContact.length !== 10) {
      alert("Alternate Contact must be 10 digits");
      return;
    }
    if (signupData.password !== signupData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Signup Data:", signupData);
    alert("Signup Successful!");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f5f5f5",
        p: 2,
      }}
    >
      <Paper elevation={6} sx={{ width: 800, borderRadius: 3, overflow: "hidden" }}>
        <Tabs value={tab} onChange={(e, newVal) => setTab(newVal)} centered>
          <Tab label="Login" />
          <Tab label="Sign Up" />
        </Tabs>

        <AnimatePresence mode="wait">
          {tab === 0 ? (
            // ------------------- LOGIN ---------------------
            <motion.div
              key="login-form"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.4 }}
            >
              <Grid container>
                {/* Left Side Image */}
                <Grid item xs={12} md={6} sx={{ p: 2, }}>
                  <img
                    src="login4.png"
                    alt="Login"
                    style={{ width: "300px", height: "300px" , marginLeft:"50px"}}
                  />
                </Grid>

                {/* Right Side Form */}
                <Grid item xs={12} md={6} sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    Welcome Back
                  </Typography>
                  <form onSubmit={handleLoginSubmit}>
                    <TextField
                      label="Email"
                      name="email"
                      type="email"
                      margin="normal"
                      width="50px"
                      style={{
                        
                      }}
                      value={loginData.email}
                      onChange={handleLoginChange}
                      required
                    /><br/>
                    <TextField
                      label="Password"
                      name="password"
                      type="password"
                      margin="normal"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      required
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{ mt: 2, borderRadius: 2 }}
                    >
                      Login
                    </Button>
                  </form>
                </Grid>
              </Grid>
            </motion.div>
          ) : (
            // ------------------- SIGN UP ---------------------
            <motion.div
              key="signup-form"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.4 }}
            >
              <Grid container>
                {/* Left Side Image */}
                <Grid item xs={12} md={6} sx={{ p: 2, }}>
                  <img
                    src="login1.png"
                    alt="Signup"
                    style={{ width: "300px", height: "300px",marginLeft:'500px' }}
                  />
                </Grid>

                {/* Right Side Form */}
                <Grid item xs={12} md={6} sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ mb: 2 }}>
                    Create Account
                  </Typography>
                  <form onSubmit={handleSignupSubmit}>
                    <TextField
                      label="Username"
                      name="username"
                      margin="normal"
                      value={signupData.username}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Email"
                      name="email"
                      
                      margin="normal"
                      value={signupData.email}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Category"
                      name="category"
                      
                      margin="normal"
                      value={signupData.category}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Contact Number"
                      name="contact"
                      
                      margin="normal"
                      value={signupData.contact}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Alternate Contact Number"
                      name="altContact"
                    
                      margin="normal"
                      value={signupData.altContact}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Address"
                      name="address"
                      margin="normal"
                      value={signupData.address}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Password"
                      name="password"
                      type="password"
                      margin="normal"
                      value={signupData.password}
                      onChange={handleSignupChange}
                      required
                    />
                    <TextField
                      label="Confirm Password"
                      name="confirmPassword"
                      type="password"
                      margin="normal"
                      value={signupData.confirmPassword}
                      onChange={handleSignupChange}
                      required
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{ mt: 2, borderRadius: 2 }}
                    >
                      Sign Up
                    </Button>
                  </form>
                </Grid>
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>
    </Box>
  );
}
