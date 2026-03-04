import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import LoginFrom from "./Pages/LoginFrom";
import Home from "./Pages/Home";
import RegisterFrom from "./Pages/RegisterFrom";
import ProtectedRoute from "./utils/ProtectedRoute";
import PublicRoute from "./utils/PublicRoute";
import { ToastContainer } from "react-toastify";
import ChangePassword from "./Pages/ChangePassword";
import Profile from "./Pages/Profile";
import UpdateProfile from "./Pages/UpdateProfile";
import CreatePost from "./Pages/CreatePost";
import Followers from "./Pages/Followers";
import Following from "./Pages/Following";
import axios from "axios";
import { jwtDecode } from 'jwt-decode';
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { setAccessToken } from "./Redux/authSlice";

function App() {
  const dispatch = useDispatch();
  const { accessToken, refreshToken } = useSelector((state) => state.auth);
  useEffect(() => {
    const checkAndRefreshToken = async () => {
      if (!accessToken || !refreshToken) return;

      try {
        const decoded = jwtDecode(accessToken);
        const isExpired = dayjs.unix(decoded.exp).isBefore(dayjs());

        if (isExpired) {
          const response = await axios.post(
            "https://api.freeapi.app/api/v1/users/refresh-token",
            {
              refresh_token: refreshToken,
            }
          );

          const newAccessToken = response.data.access_token;
          dispatch(setAccessToken(newAccessToken));
          sessionStorage.setItem("token", newAccessToken);
        }
      } catch (err) {
        console.error("Refresh failed:", err);
        dispatch(logout());
      }
    };

    checkAndRefreshToken();
  }, [accessToken, refreshToken, dispatch]);

  return (
    <>
      <ToastContainer position="top-right" autoClose={1000} />
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <PublicRoute>
                <LoginFrom />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterFrom />
              </PublicRoute>
            }
          />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/changePassword"
            element={
              <ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:username"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/updateProfile"
            element={
              <ProtectedRoute>
                <UpdateProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/createPost"
            element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/createPost/:id"
            element={
              <ProtectedRoute>
                <CreatePost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/followers/:username"
            element={
              <ProtectedRoute>
                <Followers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/following/:username"
            element={
              <ProtectedRoute>
                <Following />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </>
  );
}

export default App;
