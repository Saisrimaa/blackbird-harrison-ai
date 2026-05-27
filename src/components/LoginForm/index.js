import React, { useState } from "react";
import EmailValidator from "email-validator";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  // ✅ Password validation function
  const validatePassword = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  };

  const isEmailValid = EmailValidator.validate(email);
  const isPasswordValid = validatePassword(password);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEmailValid && isPasswordValid) {
      setSuccess(true);
      console.log("Login Success");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", marginTop: "100px" }}>
      
      {/* Email Field */}
      <TextField
        fullWidth
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={email.length > 0 && !isEmailValid}
        helperText={
          email.length > 0 && !isEmailValid ? "Invalid email address" : ""
        }
        margin="normal"
      />

      {/* Password Field */}
      <TextField
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={password.length > 0 && !isPasswordValid}
        helperText={
          password.length > 0 && !isPasswordValid
            ? "Password must be 8+ chars, include upper, lower, number, special char"
            : ""
        }
        margin="normal"
      />

      {/* Submit Button */}
      <Button
        variant="contained"
        fullWidth
        onClick={handleSubmit}
        style={{ marginTop: "20px" }}
      >
        Submit
      </Button>

      {/* Success Snackbar */}
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
      >
        <Alert severity="success" onClose={() => setSuccess(false)}>
          Login Successful!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default LoginForm;