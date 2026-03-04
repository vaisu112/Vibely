// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js'
import profileReducer from './profileSlice.js'
import postReducer from './postSlice.js'
export const store = configureStore({
  reducer: {
    auth:authReducer,
    profile:profileReducer,
    posts : postReducer,
   devTools: process.env.NODE_ENV !== 'production'
  },
});
