const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const Post = require('../models/Post');

const router = express.Router();
const uploadsDir = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9.-]/g, '');
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const fileFilter = (_req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

const normalizeTags = (tagsValue) => {
  if (!tagsValue) return [];
  if (Array.isArray(tagsValue)) {
    return tagsValue.map((tag) => String(tag).trim()).filter(Boolean);
  }
  return String(tagsValue)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
};

const deleteImageFile = (imageUrl = '') => {
  if (!imageUrl || !imageUrl.startsWith('/uploads/')) return;

  const relativePath = imageUrl.replace(/^\//, '');
  const filePath = path.join(__dirname, '..', relativePath);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

router.get('/', async (_req, res, next) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    next(error);
  }
});

router.post('/', upload.single('image'), async (req, res, next) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      author: req.body.author,
      content: req.body.content,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : '',
      tags: normalizeTags(req.body.tags)
    });

    res.status(201).json(post);
  } catch (error) {
    if (req.file) {
      deleteImageFile(`/uploads/${req.file.filename}`);
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

router.put('/:id', upload.single('image'), async (req, res, next) => {
  try {
    const existingPost = await Post.findById(req.params.id);

    if (!existingPost) {
      if (req.file) {
        deleteImageFile(`/uploads/${req.file.filename}`);
      }
      return res.status(404).json({ message: 'Post not found' });
    }

    const oldImageUrl = existingPost.imageUrl;

    existingPost.title = req.body.title;
    existingPost.author = req.body.author;
    existingPost.content = req.body.content;
    existingPost.tags = normalizeTags(req.body.tags);

    if (req.file) {
      existingPost.imageUrl = `/uploads/${req.file.filename}`;
    }

    await existingPost.save();

    if (req.file && oldImageUrl && oldImageUrl !== existingPost.imageUrl) {
      deleteImageFile(oldImageUrl);
    }

    res.json(existingPost);
  } catch (error) {
    if (req.file) {
      deleteImageFile(`/uploads/${req.file.filename}`);
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    deleteImageFile(post.imageUrl);

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    next(error);
  }
});

module.exports = router;
