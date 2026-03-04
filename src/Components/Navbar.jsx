import React, {useEffect} from "react";

import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {  logoutUser, resatState } from "../Redux/authSlice";
import CreateIcon from '@mui/icons-material/PostAdd';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';

function Navbar() {
const { loading, error, message, success } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  

 
  const logoutHandler = () => {
      dispatch(logoutUser());
  };
  
    useEffect(() => {
      if (success) {
        dispatch(resatState())
        navigate('/')
      }
      
    }, [success, message,error])




  return (
     <AppBar position="static" sx={{ bgcolor: "white" }}>
      <Toolbar>
        <Typography onClick={()=>navigate('/home')} variant="h6" sx={{ flexGrow: 1, color:"black",cursor:'pointer' }}>
          {" "}
          Snapzo
        </Typography>
          <IconButton onClick={()=>navigate('/createPost')}  sx= {{mr:2}}color="white" variant="outlined">
          <CreateIcon />
        </IconButton>
          <IconButton  loading={loading} onClick={()=>navigate("/profile")} sx={{mr:2}} color="white" variant="outlined">
          <AccountCircleIcon/>
        </IconButton>
          <IconButton loading={loading} onClick={logoutHandler} color="white" variant="outlined">
          <LogoutIcon/>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
