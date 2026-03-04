import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const getProfile = createAsyncThunk(
  "profile/get",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        "https://api.freeapi.app/api/v1/social-media/profile",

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

export const UpdateProfileApi = createAsyncThunk(
  "profile/update",
  async (formData, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.patch(
        "https://api.freeapi.app/api/v1/social-media/profile",
        formData,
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

export const getProfileByUserName = createAsyncThunk(
  "profile/getByUserName",
  async (username, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/profile/u/${username}`,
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

export const followUnfollowUser = createAsyncThunk(
  "user/followUnfollow",
  async (profileId, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.post(
        `https://api.freeapi.app/api/v1/social-media/follow/${profileId}`,
        profileId,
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

export const getfollowers = createAsyncThunk(
  "user/getfollowers",
  async (username, thunkAPI) => {
    console.log(username);
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/follow/list/followers/${username}`,
        username,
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

export const getfollowing = createAsyncThunk(
  "user/getfollowing",
  async (username, thunkAPI) => {
    console.log(username);
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/follow/list/following/${username}`,
        username,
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
  profile: {},
  followers: [],
  following: [],
  loading: false,
  error: null,
  success: false,
  message: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    loading: false,
    error: null,
    data: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.data;
        state.message = action.payload.message;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })
      .addCase(UpdateProfileApi.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(UpdateProfileApi.fulfilled, (state, action) => {
        state.loading = false;
        state.UpdateProfile = action.payload.data;
        state.message = action.payload.message;
        state.success = action.payload.success;
        toast.success(action.payload.message || " UpdateProfile successful");
      })
      .addCase(UpdateProfileApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
        state.success = action.payload.success;
        toast.error(action.payload.message || " UpdateProfile failed");
      })

      // get Profile By Username//
      .addCase(getProfileByUserName.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getProfileByUserName.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.data;
        state.message = action.payload.message;
      })
      .addCase(getProfileByUserName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

      //Follow unfollow User//
      .addCase(followUnfollowUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(followUnfollowUser.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(followUnfollowUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

      // get Followers //
      .addCase(getfollowers.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getfollowers.fulfilled, (state, action) => {
        state.loading = false;
        state.followers = action.payload.data.followers;
        state.message = action.payload.message;
      })
      .addCase(getfollowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

      // get Following //
      .addCase(getfollowing.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getfollowing.fulfilled, (state, action) => {
        state.loading = false;
        state.following = action.payload.data.following;
        state.message = action.payload.message;
      })
      .addCase(getfollowing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      });
  },

  reducers: {
    resatState: (state) => {
      (state.error = null), (state.success = false), (state.message = null);
    },
  },
});

export const { login, register, logout, resatState } = profileSlice.actions;
export default profileSlice.reducer;
