// components/Login.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  TextField,
  Button,
  Box,
  Typography,
  CardContent,
  CircularProgress,
} from "@mui/material";
import { changePassword, resatState } from "../Redux/authSlice";

function Login() {
  const [newPassword, setNewPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { error, loading, message } = useSelector((state) => state.auth);
   console.log('error', error, message)
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;
    dispatch(
      changePassword({ newPassword: newPassword, oldPassword: oldPassword })
    );
  };
  const validate = () => {
    const newErrors = {};
    if (!newPassword.trim()) {
      newErrors.newPassword = "newPassword is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "newPassword must be at least 6 characters";
    }

    if (!oldPassword) {
      newErrors.oldPassword = "oldPassword is required";
    } else if (oldPassword.length < 6) {
      newErrors.oldPassword = "oldPassword must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  useEffect(() => {
    if (message === 'Password changed successfully') {
      navigate("/home");
      dispatch(resatState());
    }
  }, [message]);
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, boxShadow: 1, padding: 4, borderRadius: 1 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom textAlign="center">
            Change Passoword
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Old Password"
              type="oldPassword"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              margin="normal"
              required
              error={Boolean(errors.oldPassword)}
              helperText={errors.oldPassword}
            />
              <TextField
              fullWidth
              label="New Password"
              type="text"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              margin="normal"
              required
              error={Boolean(errors.newPassword)}
              helperText={errors.newPassword}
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
                Change Password
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
