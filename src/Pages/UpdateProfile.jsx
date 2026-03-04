import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  UpdateProfileApi,
  getProfile,
  resatState,
} from "../Redux/profileSlice";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, success } = useSelector((state) => state.profile);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    location: "",
    countryCode: "",
    phoneNumber: "",
    dob: "",
  });
    useEffect(() => {
      dispatch(getProfile());
    }, [dispatch]);

  useEffect(() => {
    if (success) {
      navigate("/profile");
      dispatch(resatState())
    }
  }, [success]);

  useEffect(() => {
    if (profile) {
      setFormData({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        bio: profile.bio || "",
        location: profile.location || "",
        countryCode: profile.countryCode || "",
        phoneNumber: profile.phoneNumber || "",
        dob: profile.dob ? profile.dob.split("T")[0] : "",
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(UpdateProfileApi(formData));
    dispatch(resatState());
  };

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
            Update Profile
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="First Name"
              name="firstName"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              required
              value={formData.firstName}
            />
            <TextField
              label="Last Name"
              name="lastName"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              required
              value={formData.lastName}
            />
            <TextField
              label="Bio"
              name="bio"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              value={formData.bio}
              multiline
              rows={3}
            />
            <TextField
              label="Location"
              name="location"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              value={formData.location}
            />
            <TextField
              label="Country Code"
              name="countryCode"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              value={formData.countryCode}
            />
            <TextField
              label="Phone Number"
              name="phoneNumber"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              value={formData.phoneNumber}
            />
            <TextField
              label="Date of Birth"
              name="dob"
              type="date"
              fullWidth
              sx={{ mb: 2 }}
              onChange={handleChange}
              value={formData.dob}
              InputLabelProps={{
                shrink: true,
              }}
            />

     <Button
  disabled={
    !formData.firstName.trim() &&
    !formData.lastName.trim() &&
    !formData.bio.trim() &&
    !formData.location.trim() &&
    !formData.countryCode.trim() &&
    !formData.phoneNumber.trim() &&
    !formData.dob
  }
  type="submit"
  variant="contained"
  color="primary"
  fullWidth
>
  Save Changes
</Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};
export default UpdateProfile;
