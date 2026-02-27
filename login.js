import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Tabs,
  Tab,
  Box,
  Container,
} from "@mui/material";

export default function AuthPage() {
  const [tab, setTab] = useState(0);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
    contact: "",
    role:'user'
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "login") {
      setLoginData({ ...loginData, [name]: value });
    } else {
      setSignupData({ ...signupData, [name]: value });
    }
  };

  const validate = (type) => {
    let newErrors = {};

    if (type === "login") {
      if (!loginData.email) {
        newErrors.email = "Email is required";
      } else if (!loginData.email.includes("@")) {
        newErrors.email = "Enter a valid email address";
      }

      if (!loginData.password) {
        newErrors.password = "Password is required";
      }
    } else {
      if (!signupData.username) newErrors.username = "Username is required";

      if (!signupData.email) {
        newErrors.email = "Email is required";
      } else if (!signupData.email.includes("@")) {
        newErrors.email = "Enter a valid email address";
      }

      if (!signupData.password) newErrors.password = "Password is required";

      if (!signupData.contact) {
        newErrors.contact = "Contact number is required";
      } else if (!/^[0-9]{10}$/.test(signupData.contact)) {
        newErrors.contact = "Contact number must be 10 digits";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (type) => {
    if (validate(type)) {
      alert(type === "login" ? "Login Successful!" : "Signup Successful!");

      // Reset the forms after successful submit
      setLoginData({ email: "", password: "" });
      setSignupData({ username: "", email: "", password: "", contact: "" });
      setErrors({});
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "50px" }}>
      <Paper
        elevation={6}
        style={{ padding: "20px", borderRadius: "20px" }}
        className="w-full"
      >
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="Login" />
          <Tab label="Sign Up" />
        </Tabs>

        {/* Login Form */}
        {tab === 0 && (
          <Box className="p-4">
            <Typography variant="h5" className="mb-4 text-center font-bold">
              Login
            </Typography>
            <TextField
              label="Email"
              name="email"
              fullWidth
              margin="normal"
              value={loginData.email}
              onChange={(e) => handleChange(e, "login")}
              error={!!errors.email}
              helperText={errors.email}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={loginData.password}
              onChange={(e) => handleChange(e, "login")}
              error={!!errors.password}
              helperText={errors.password}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              style={{ marginTop: "20px" }}
              onClick={() => handleSubmit("login")}
            >
              Login
            </Button>
            <Typography
              variant="body2"
              align="center"
              style={{ marginTop: "15px" }}
            >
              Don’t have an account?{" "}
              <Button variant="text" onClick={() => setTab(1)}>
                Sign Up
              </Button>
            </Typography>
          </Box>
        )}

        {/* Sign Up Form */}
        {tab === 1 && (
          <Box className="p-4">
            <Typography variant="h5" className="mb-4 text-center font-bold">
              Sign Up
            </Typography>
            <TextField
              label="Username"
              name="username"
              fullWidth
              margin="normal"
              value={signupData.username}
              onChange={(e) => handleChange(e, "signup")}
              error={!!errors.username}
              helperText={errors.username}
            />
            <TextField
              label="Email"
              name="email"
              fullWidth
              margin="normal"
              value={signupData.email}
              onChange={(e) => handleChange(e, "signup")}
              error={!!errors.email}
              helperText={errors.email}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={signupData.password}
              onChange={(e) => handleChange(e, "signup")}
              error={!!errors.password}
              helperText={errors.password}
            />
            <TextField
              label="Contact Number"
              name="contact"
              fullWidth
              margin="normal"
              value={signupData.contact}
              onChange={(e) => handleChange(e, "signup")}
              error={!!errors.contact}
              helperText={errors.contact}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              style={{ marginTop: "20px" }}
              onClick={() => handleSubmit("signup")}
            >
              Sign Up
            </Button>
            <Typography
              variant="body2"
              align="center"
              style={{ marginTop: "15px" }}
            >
              Already have an account?{" "}
              <Button variant="text" onClick={() => setTab(0)}>
                Login
              </Button>
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
}
