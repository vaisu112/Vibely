import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const createPost = createAsyncThunk(
  "post/create",
  async (postData, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/social-media/posts",
        postData,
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

export const getAllPosts = createAsyncThunk(
  "posts/getAll",
  async (pageNumber, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        "https://api.freeapi.app/api/v1/social-media/posts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
             params: {
            limit: 5,
            page: pageNumber,
          },
        }
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  "post/delete",
  async (postId, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.delete(
        `https://api.freeapi.app/api/v1/social-media/posts/${postId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      thunkAPI.dispatch(getAllPosts());
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getPostById = createAsyncThunk(
  "post/getById",
  async (postId, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/posts/${postId}`,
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

export const getMyPosts = createAsyncThunk(
  "posts/getMy",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/posts/get/my`,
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

export const updatePost = createAsyncThunk(
  "posts/update",
  async ({ formData, id }, thunkAPI) => {
    console.log(formData);
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.patch(
        `https://api.freeapi.app/api/v1/social-media/posts/${id}`,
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

export const getPostsByUsername = createAsyncThunk(
  "posts/getByUsername",
  async (username, thunkAPI) => {
    console.log('api', username)
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/posts/get/u/${username}`,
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


export const postLikeUnlike = createAsyncThunk(
  "posts/likeUnlike",
  async (postId, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.post(
        `https://api.freeapi.app/api/v1/social-media/like/post/${postId}`,postId,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      thunkAPI.dispatch(getAllPosts())
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const postAddComments = createAsyncThunk(
  "posts/addComments",
  async (commentsData, thunkAPI) => {
    console.log(commentsData);
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.post(
        `https://api.freeapi.app/api/v1/social-media/comments/post/${commentsData.postId}`,{content:commentsData.content},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      thunkAPI.dispatch(getAllPosts())
      thunkAPI.dispatch(getPostComments(commentsData.postId))
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getPostComments = createAsyncThunk(
  "posts/getComments",
  async (postId, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.get(
        `https://api.freeapi.app/api/v1/social-media/comments/post/${postId}`,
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

export const updateComment = createAsyncThunk(
  "comments/update",
  async (commentsData, thunkAPI) => {
    console.log(commentsData)
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.patch(
        `https://api.freeapi.app/api/v1/social-media/comments//${commentsData.commentId}`,{content:commentsData.content},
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

export const deleteComment = createAsyncThunk(
  "comments/delete",
  async (commentId, thunkAPI) => {
    console.log('you')
    const state = thunkAPI.getState();
    const token = state.auth.accessToken;

    try {
      const res = await axios.delete(
        `https://api.freeapi.app/api/v1/social-media/comments//${commentId}`,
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
  posts: [],
  post: {},
  postComments:[],
  myPosts: [],
  loading: false,
  error: null,
  success: false,
  message: null,
};

const postSlice = createSlice({
  name: "post",

  initialState,
  reducers: {
    resatState: (state) => {
      state.error = null;
      state.success = false;
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // create post//
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.success = true
        toast.success(action.payload.message || "createPost successful");
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
        state.success =false
        toast.error(action.payload.message || "createPost failed");
      })
      //getAllPosts//
      .addCase(getAllPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.data;
        state.message = action.payload.message;
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })
      //delete post//
      .addCase(getPostById.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload.data;
        state.message = action.payload.message;
      })
      .addCase(getPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

      .addCase(updatePost.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
        state.success = true;
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success =false;
        state.message = action.payload.message;
      })
      //get my posts//
      .addCase(getMyPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getMyPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = action.payload.data.posts;
        state.message = action.payload.message;
      })
      .addCase(getMyPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

        //get By posts//
      .addCase(getPostsByUsername.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getPostsByUsername.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = action.payload.data.posts;
        state.message = action.payload.message;
      })
      .addCase(getPostsByUsername.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

         //Posts Like Unlike//
      .addCase(postLikeUnlike.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(postLikeUnlike.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(postLikeUnlike.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })
           // postAdd comments//

      .addCase(postAddComments.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(postAddComments.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message;
      })
      .addCase(postAddComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload.message;
      })

      //get post comments//
      .addCase(getPostComments.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(getPostComments.fulfilled, (state, action) => {
        state.loading = false;
        state.postComments = action.payload.data.comments
      })
      .addCase(getPostComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

       //Update comments//
      .addCase(updateComment.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(updateComment.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updateComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
       //Delete comments//
      .addCase(deleteComment.pending, (state) => {
        state.loading = true;
        state.error = null;
        (state.success = false), (state.message = null);
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.loading = false;
        toast.success(action.payload.message || "deleteComment successful");
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload.message || "deleteComment failed");
      })
  },


  reducers: {
    resatState: (state) => {
      (state.error = null), (state.success = false), (state.message = null);
    },
  },
});

export const { resatState } = postSlice.actions;
export default postSlice.reducer;
