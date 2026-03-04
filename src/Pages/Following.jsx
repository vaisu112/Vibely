import React,{useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { useParams,Link } from 'react-router-dom';
import {getfollowing} from '../Redux/profileSlice'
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
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

function Following() {
  const {username} = useParams()
const dispatch = useDispatch()
const{following} = useSelector(state=>state.profile)


useEffect(()=>{
 dispatch(getfollowing(username))

},[]);

 const followUnfollowHandle = (id) => {
    dispatch(followUnfollowUser(id));
    dispatch(getfollowing(username));
  };

  return (
    <>
    <Navbar/>
    <Card sx={{ maxWidth: 400, margin: "auto", mt: 4, minHeight:"76vh" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Following
        </Typography>
        <List>
          {following?.map((following) => {
            const { profile, isFollowing } = following;
            return (
              <React.Fragment key={profile._id}>
                <ListItem
                
                >
                  <ListItemAvatar>
                    <Avatar component={Link}
                  to={`/profile/${following.username}`}
                     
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

export default Following