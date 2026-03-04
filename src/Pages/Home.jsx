import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Typography,
  IconButton,
  Stack,
  Divider,
  TextField,
  Button,
  Pagination,
} from "@mui/material";
import {
  Favorite,
  FavoriteBorder,
  Comment,
  Delete,
  Edit,
  Update
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllPosts,
  deletePost,
  postLikeUnlike,
  postAddComments,
  getPostComments,
  updateComment,
  deleteComment,
} from "../Redux/postSlice";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading,postComments } = useSelector(
    (state) => state.posts
  );
  console.log('posts', posts)
  const { user } = useSelector((state) => state.auth);
  const [comments, setComments] = useState({});
  const [editingCommentId, setEditingCommentId] = useState(null);

const page = posts.page||1;
const totalPages=posts.totalPages||1

  useEffect(() => {
    dispatch(getAllPosts(1));
  }, [dispatch]);



  const handleChange=(event,value)=>{
    dispatch(getAllPosts(value))
  }

  const safePosts = Array.isArray(posts.posts) ? posts.posts : [];

  const handleLikeToggle = (postId) => {
    dispatch(postLikeUnlike(postId));
  };

  const handleCommentChange = (id, value) => {
    setComments((prev) => ({ ...prev, [id]: value }));
  };

  const handleAddComment = (postId) => {
    if (!comments[postId]) return;
    dispatch(postAddComments({ postId, content: comments[postId] })).then(() => {
      dispatch(getPostComments(postId));
    });
    setComments((prev) => ({ ...prev, [postId]: "" }));
  };

  const handleDeletePost = (postId) => {
    dispatch(deletePost(postId));
  };

  const handleShowComments = (postId) => {
    dispatch(getPostComments(postId));
  };

  const handleEditClick = (commentId, content) => {
    setEditingCommentId(commentId);
    setComments((prev) => ({ ...prev, [commentId]: content }));
  };

  const handleUpdateComment = (commentId, postId) => {
    dispatch(updateComment({ commentId, content: comments[commentId] })).then(() => {
      dispatch(getPostComments(postId));
    });
    setEditingCommentId(null);
    setComments((prev) => ({ ...prev, [commentId]: "" }));
  };

  const handleDeleteComment = (commentId, postId) => {
    dispatch(deleteComment(commentId)).then(() => {
      dispatch(getPostComments(postId));
    });
  };

  return (
    <Box>
      <Navbar />
      <Box sx={{ p: 2, maxWidth: 600, mx: "auto", minHeight:"76vh" }}>
        <Typography variant="h5" fontWeight={600} mb={2}>
         Your Feed
        </Typography>

        {loading && <Typography>Loading...</Typography>}
        {/* {error && <Typography color="error">{error}</Typography>} */}

        {safePosts.map((post) => (
          <Card key={post._id} sx={{ mb: 4, borderRadius: 2 }}>
            <CardHeader
              avatar={
                <Avatar
                  component={Link}
                  to={`/profile/${post.author.account.username}`}
                  src={post.author?.account?.avatar?.url}
                >
                  {post.author?.firstName?.[0]}
                </Avatar>
              }
              title={`${post.author?.firstName || "User"} ${
                post.author?.lastName || ""
              }`}
              subheader={new Date(post.createdAt).toLocaleDateString()}
              action={
                <Stack direction="row">
                  {user._id === post.author.account._id && (
                    <IconButton onClick={() => handleDeletePost(post._id)}>
                      <Delete />
                    </IconButton>
                  )}
                  {user._id === post.author.account._id && (
                    <IconButton component={Link} to={`/createPost/${post._id}`}>
                      <Edit />
                    </IconButton>
                  )}
                </Stack>
              }
            />

            {post.images?.length > 0 && (
              <Box
                component="img"
                src={post.images[0].url}
                alt="post"
                sx={{
                  width: "100%",
                  height: "auto",
                  maxHeight: 450,
                  objectFit: "cover",
                }}
              />
            )}

            <CardContent>
              <Stack direction="row" spacing={1}>
                <IconButton onClick={() => handleLikeToggle(post._id)}>
                  {post.isLiked ? (
                    <Favorite color="error" />
                  ) : (
                    <FavoriteBorder />
                  )}
                </IconButton>
                <IconButton onClick={() => handleShowComments(post._id)}>
                  <Comment />
                </IconButton>
              </Stack>

              <Typography variant="body2" mt={1}>
                <strong>{post.likes || 0}</strong> likes
              </Typography>

              <Typography variant="body1" mt={1}>
                <strong>{post.author?.firstName}</strong> {post.content}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={1}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Add a comment..."
                  value={comments[post._id] || ""}
                  onChange={(e) =>
                    handleCommentChange(post._id, e.target.value)
                  }
                />
                <Button onClick={() => handleAddComment(post._id)}>Post</Button>
              </Stack>

              {postComments?.length > 0 && (
                <Box mt={2}>
                  {postComments.map((comment) => (
                    <Box key={comment._id} sx={{ mb: 1 }}>
                      <Typography variant="body2">
                        <strong>{comment.author.account.username}</strong>:{" "}
                        {editingCommentId === comment._id
                          ? null
                          : comment.content}
                      </Typography>

                      {editingCommentId === comment._id && (
                        <Stack direction="row" spacing={1} mt={0.5}>
                          <TextField
                            size="small"
                            value={comments[comment._id] || ""}
                            onChange={(e) =>
                              handleCommentChange(comment._id, e.target.value)
                            }
                          />
                          <IconButton
                            onClick={() =>
                              handleUpdateComment(comment._id, post._id)
                            }
                          >
                            <Update />
                          </IconButton>
                        </Stack>
                      )}

                      <Stack direction="row" spacing={1} mt={0.5}>
                        {user._id === comment.author.account._id && (
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleEditClick(comment._id, comment.content)
                            }
                          >
                            <Edit />
                          </IconButton>
                        )}
                        {user._id === comment.author.account._id && (
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleDeleteComment(comment._id, post._id)
                            }
                          >
                            <Delete />
                          </IconButton>
                        )}
                      </Stack>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>
      <Box display="flex" justifyContent="center"my={3}>

        <Pagination
        count={totalPages}
        page={page}
        onChange={handleChange}
        
        color="primary"
        showFirstButton
        showLastButton
        
        />
        
      </Box>

      <Footer />
    </Box>
  );
};

export default Home;
