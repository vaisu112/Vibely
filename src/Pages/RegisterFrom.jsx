// components/AddStudent.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Box,
  Typography,
  CardContent,
  Card,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import { registerUser, resatState } from "../Redux/authSlice";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    role: "ADMIN",
  });
  const [errors, setErrors] = useState({});

  const { loading, message, success } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(registerUser(formData));
  };
  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (success) {
      navigate("/");
      dispatch(resatState());
    }
  }, [success, message]);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, boxShadow: 3, padding: 4, borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom textAlign="center">
            Register
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              name="email"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              required
              error={Boolean(errors.email)}
              helperText={errors.email}
            />
            <TextField
              label="Username"
              name="username"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              required
              error={Boolean(errors.username)}
              helperText={errors.username}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              required
              error={Boolean(errors.password)}
              helperText={errors.password}
            />

            <Box
              mt={3}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                startIcon={loading && <CircularProgress size={20} />}
              >
                Register
              </Button>

              <Button component={Link} to="/" variant="outlined">
                Already have an account?
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
