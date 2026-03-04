import react, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getProfile,
  getProfileByUserName,
  followUnfollowUser,
} from "../Redux/profileSlice";
import { getMyPosts, getPostsByUsername } from "../Redux/postSlice";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Chip,
  Button,
  ImageList,
  ImageListItem,
} from "@mui/material";
import Navbar from "../Components/Navbar";
// import { Email, LocationOn, Cake } from "@mui/icons-material";
const Profile = () => {
  const { username } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, loading } = useSelector((state) => state.profile);
  const { myPosts } = useSelector((state) => state.posts);
  const { user } = useSelector((state) => state.auth);
  const {
    firstName,
    lastName,
    bio,
    dob,
    location,
    phoneNumber,
    countryCode,
    followersCount,
    followingCount,
    createdAt,
    account,
    isFollowing,
  } = profile || {};
// 6877b6e09b04e0323c296f35
  useEffect(() => {
    if (username) {
      dispatch(getProfileByUserName(username));

      dispatch(getPostsByUsername(username));
    } else {
      dispatch(getProfile());
      dispatch(getMyPosts());
    }
  }, []);

  const followeHandle = () => {
    dispatch(followUnfollowUser(account._id));

    setTimeout(() => {
    dispatch(getProfileByUserName(username));
    }, 1000);
  };

  return (
           <>
           <Navbar/>
           {loading && <Typography>Loading...</Typography>}
    <Box maxWidth="800px" mx="auto" mt={4} p={2}>
      {/* Profile Header */}
      <Box display="flex" alignItems="center" gap={4} flexWrap="wrap">
        <Avatar
          src={account?.avatar?.url}
          alt={`${firstName} ${lastName}`}
          sx={{ width: 120, height: 120 }}
        />
        <Box flex={1}>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="h6">@{account?.username}</Typography>
           { user?._id === profile?.account?._id && <Button
              variant="outlined"
              size="small"
              onClick={() => navigate("/updateProfile")}
            >
              Edit Profile
            </Button>}
          </Box>

          <Box display="flex" gap={4} mt={1}>
            <Typography>
              <strong>{myPosts.length}</strong> posts
            </Typography>
            <Typography
              sx={{
                cursor: "pointer",
                textDecoration: "none",
                color: "inherit",
              }}
              component={Link}
              to={`/followers/${account?.username}`}
            >
              <strong>{followersCount}</strong> followers
            </Typography>
            <Typography
              sx={{
                cursor: "pointer",
                textDecoration: "none",
                color: "inherit",
              }}
              component={Link}
              to={`/following/${account?.username}`}
            >
              <strong>{followingCount}</strong> following
            </Typography>
          </Box>

          <Typography fontWeight={600} mt={1}>
            {firstName} {lastName}
          </Typography>

          {isFollowing && profile?.account._id !== user?._id && (
            <Button
              onClick={() => followeHandle()}
              variant="outlined"
              size="small"
            >
              Unfollow
            </Button>
          )}
          {!isFollowing && profile?.account._id !== user?._id && (
            <Button
              onClick={() => followeHandle()}
              variant="outlined"
              size="small"
            >
              Follow
            </Button>
          )}
          {bio && (
            <Typography variant="body2" mt={0.5}>
              {bio}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Extra Info */}
      <Box mt={3}>
        {account?.email && (
          <Typography variant="body2">
            Email: {account?.email}{" "}
            {!account?.isEmailVerified && (
              <Typography component="span" color="error">
                (Not Verified)
              </Typography>
            )}
          </Typography>
        )}
        {location && (
          <Typography variant="body2">Location: {location}</Typography>
        )}
        {dob && (
          <Typography variant="body2">
            DOB: {new Date(dob).toLocaleDateString()}
          </Typography>
        )}
        {phoneNumber && (
          <Typography variant="body2">
            Phone: {countryCode} {phoneNumber}
          </Typography>
        )}
        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          mt={1}
        >
          Joined on {new Date(createdAt).toLocaleDateString()}
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={2}>
        {myPosts.length > 0 ? (
          myPosts.map((post) => (
            <Grid item xs={12} key={post._id}>
              <ImageList cols={3} gap={8}>
                {post.images?.map((image) => (
                  <ImageListItem key={image._id}>
                    <img
                      src={image.url}
                      alt="Post"
                      loading="lazy"
                      style={{ borderRadius: 6 }}
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            </Grid>
          ))
        ) : (
          <Typography>No posts to show.</Typography>
        )}
      </Grid>
    </Box>
    </> 
  );
};

export default Profile;
