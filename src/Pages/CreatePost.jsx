import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Button,
  TextField,
  Typography,
  Chip,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { useNavigate, useParams } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { createPost, getPostById, updatePost, resatState } from "../Redux/postSlice";
import Navbar from "../Components/Navbar";

const CreatePostForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { post, success } = useSelector((state) => state.posts);

  useEffect(() => {
    if (id) {
      dispatch(getPostById(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (success) {
      navigate("/home");
      dispatch(resatState());
    }
  }, [success, navigate, dispatch]);

  // Yup validation schema
  const validationSchema = Yup.object({
    content: Yup.string().required("Content is required"),
    images: Yup.array().max(6, "You can upload a maximum of 6 images"),
  });

  return (
    <>
      <Navbar />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="#f5f5f5"
        px={2}
      >
        <Card sx={{ width: 500, boxShadow: 2, padding: 4, borderRadius: 1 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom textAlign="center">
              {id ? "Update Post" : "Create a New Post"}
            </Typography>

            <Formik
              enableReinitialize
              initialValues={{
                content: id && post?post.content: "",
                tags: id && post?post.tags || [] : [],
                images: [],
              }}
              validationSchema={validationSchema}
              onSubmit={(values, { resetForm }) => {
                const formData = new FormData();
                formData.append("content", values.content);

                values.tags.forEach((tag, index) => {
                  formData.append(`tag[${index}]`, tag);
                });

                values.images.forEach((file) => {
                  formData.append("images", file);
                });

                if (id) {
                  dispatch(updatePost({ formData, id }));
                } else {
                  dispatch(createPost(formData));
                }

                resetForm();
              }}
            >
              {({ values, setFieldValue }) => (
                <Form>
                  <Field
                    as={TextField}
                    name="content"
                    label="Post Content"
                    fullWidth
                    multiline
                    minRows={3}
                    margin="normal"
                  />
                  <ErrorMessage
                    name="content"
                    component="div"
                    style={{ color: "red", fontSize: "0.8rem" }}
                  />

                  <Box display="flex" gap={1} alignItems="center">
                    <TextField
                      label="Add Tag"
                      value={values.tagInput || ""}
                      onChange={(e) => setFieldValue("tagInput", e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (values.tagInput && !values.tags.includes(values.tagInput)) {
                            setFieldValue("tags", [...values.tags, values.tagInput]);
                          }
                          setFieldValue("tagInput", "");
                        }
                      }}
                    />
                    <Button
                      variant="outlined"
                      disabled={!values.tagInput}
                      onClick={() => {
                        if (values.tagInput && !values.tags.includes(values.tagInput)) {
                          setFieldValue("tags", [...values.tags, values.tagInput]);
                        }
                        setFieldValue("tagInput", "");
                      }}
                    >
                      Add
                    </Button>
                  </Box>

                  <Stack direction="row" spacing={1} my={2}>
                    {values.tags.map((tag, idx) => (
                      <Chip
                        key={idx}
                        label={tag}
                        onDelete={() =>
                          setFieldValue(
                            "tags",
                            values.tags.filter((t) => t !== tag)
                          )
                        }
                        color="primary"
                      />
                    ))}
                  </Stack>

                  <Button
                    variant="contained"
                    component="label"
                    startIcon={<PhotoCamera />}
                    sx={{ mb: 2 }}
                  >
                    Upload Images
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      multiple
                      onChange={(e) => {
                        const files = Array.from(e.target.files);
                        if (files.length + values.images.length > 6) {
                          alert("You can upload a maximum of 6 images.");
                          return;
                        }
                        setFieldValue("images", [...values.images, ...files]);
                      }}
                    />
                  </Button>
                  <Typography variant="body2" color="textSecondary">
                    {values.images.length} image(s) selected
                  </Typography>
                  <ErrorMessage
                    name="images"
                    component="div"
                    style={{ color: "red", fontSize: "0.8rem" }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 3 }}
                    disabled={values.content === "" && values.images.length === 0}
                  >
                    {id ? "Update" : "Add"}
                  </Button>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default CreatePostForm;
