
const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

//getPosts display all posts
router.get('/getPosts', async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//addPosts → Add a new post
router.post('/addPosts', async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = new Post({ title, content });
    await newPost.save();
    res.status(201).json({ message: 'Post added successfully', post: newPost });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /delPosts → Delete a post by ID (send ID in body)
router.delete('/delPosts/:id', async (req, res) => {
  try {
    const { id } = req.params; // <-- Get ID from URL
    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post deleted successfully",
      post: deletedPost
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// PATCH /post/:id → Update a post by ID
router.patch('/post/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content },
      { new: true }
    );
    if (!updatedPost) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json({ message: 'Post updated successfully', post: updatedPost });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
