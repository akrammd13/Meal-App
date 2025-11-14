import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  CircularProgress,
} from "@mui/material";
import { loginUser } from "../api/auth";

export default function Login() {
  const [employeeCode, setEmployeeCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await loginUser(employeeCode, password);

      // Save JWT securely
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("empName", res.data.fullName);
      localStorage.setItem("isAdmin", res.data.isAdmin);

      window.location.href = "/dashboard"; // redirect after login
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Invalid Employee ID or Password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#f2f4f7",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        sx={{ padding: 4, width: 380, boxShadow: 4, borderRadius: "15px" }}
      >
        <Typography variant="h5" fontWeight={600} textAlign="center" mb={3}>
        Login Page
        </Typography>

        {errorMsg && (
          <Typography color="error" mb={2} textAlign="center">
            {errorMsg}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Employee ID"
            variant="outlined"
            fullWidth
            value={employeeCode}
            onChange={(e) => setEmployeeCode(e.target.value)}
            margin="normal"
            required
          />

          <TextField
            type="password"
            label="Password"
            variant="outlined"
            fullWidth
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1.2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>
        </form>
      </Card>
    </Box>
  );
}
