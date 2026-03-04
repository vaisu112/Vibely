import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(
        "https://api.freeapi.app/api/v1/users/login",
        userData
      );
      const { accessToken, user } = response.data.data;
      sessionStorage.setItem("user", JSON.stringify(user));
      sessionStorage.setItem("token", accessToken);
      thunkAPI.dispatch(seedPosts())
      return response.data; // e.g., token or user info
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);
// POST Register
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, thunkAPI) => {
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/users/register",
        userData
      );
      return res.data; // { user, token }
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);
// POST Logout
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (userData, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/users/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// POST change Password
export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (userData, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/users/change-password",
        userData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// seed -Post //
export const seedPosts = createAsyncThunk(
  "posts/seed",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/seed/social-media",{},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);



const initialState = {
  user: JSON.parse(sessionStorage.getItem("user")) || null,
  accessToken: sessionStorage.getItem("token") || null,
  loading: false,
  error: null,
  success: false,
  message: null,
  refreshToken: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.refreshToken = action.payload.data.refreshToken;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.success(action.payload.message || "Register successful");
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.success(action.payload.message || "Register failed");
      })
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.refreshToken = action.payload.data.refreshToken;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.success(action.payload.message || "Login successful");
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.error(action.payload?.message || "Login failed");
      })
      // logout
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.success;
        state.message = action.payload.message;
        state.accessToken = null;
        state.refreshToken = null;
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");
        toast.success(action.payload.message || "Logout successful");
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.error(action.payload.message || "Logout failed");
      })
      // change password
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.success(action.payload.message || "Password Changed successful");
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = action.payload.success;
        state.message = action.payload.message;
        toast.error(action.payload.message || "Password Changed failed");
      })

  },

  reducers: {
    resatState: (state) => {
      (state.error = null), (state.success = false), (state.message = null);
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
  },
});

export const { login, register, logout, resatState, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
