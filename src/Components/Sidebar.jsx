import React, { useEffect } from "react";
import {
  Box,
  List,
  Typography,
  Divider,
  ListItem,
  ListItemText,
} from "@mui/material";
import { getChatsUsers } from "../Redux/chatsSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users } = useSelector((state) => state.chat);

  useEffect(() => {
    dispatch(getChatsUsers());
  }, []);

  return (
    <Box sx={{ width: 300, bgcolor: "#f5f5f5", height: "100vh", p: 2 }}>
      <Typography variant="h6">Chats</Typography>
      <Divider sx={{ my: 1 }} />
      <Box sx={{ maxHeight: 600, overflowY: "auto" }}>
        <List>
          {users.map((chat) => (
            <ListItem
              button
              key={chat._id}
              onClick={() => navigate(`/chats/${chat._id}`)}
            >
              <ListItemText primary={chat.username} />
            </ListItem>
          ))}
        </List>
      </Box>
      <Divider sx={{ my: 1 }} />
    </Box>
  );
};

export default Sidebar;
