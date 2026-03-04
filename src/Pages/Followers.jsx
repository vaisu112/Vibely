import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { followUnfollowUser, getfollowers } from "../Redux/profileSlice";
import { useParams,Link } from "react-router-dom";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
} from "@mui/material";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function Followers() {
  const { followers } = useSelector((state) => state.profile);
  const { username } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getfollowers(username));
  }, []);
  
  return (
    <>
    <Navbar/>
    <Card sx={{ maxWidth: 400, margin: "auto", mt: 4, minHeight:"76vh" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Followers
        </Typography>
        <List>
          {followers?.map((follower) => {
            const { profile, isFollowing } = follower;
            return (
              <React.Fragment key={profile._id}>
                <ListItem
                >
                  <ListItemAvatar>
                    <Avatar
                    component={Link}
                  to={`/profile/${follower.username}`}

                      src={
                        profile?.avatar?.url ||
                        "https://via.placeholder.com/200"
                      }
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={profile.username}
                    secondary={`${profile.firstName} ${profile.lastName}`}
                  />
                </ListItem>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            );
          })}
        </List>
      </CardContent>
    </Card>
    <Footer/>
    </>
  );
}

export default Followers;
