import { Router } from 'express';
import Post from '../models/Post.js';
import auth from '../middleware/auth.js';

const router = Router();
const LIMIT = 5; // posts per page

// Public feed with pagination: /api/posts?page=1&sort=latest
router.get('/', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const sorts = {
    latest: { createdAt: -1 },
    liked: { likeCount: -1, createdAt: -1 },
    commented: { commentCount: -1, createdAt: -1 },
  };
  const posts = await Post.aggregate([
    { $addFields: { likeCount: { $size: '$likes' }, commentCount: { $size: '$comments' } } },
    { $sort: sorts[req.query.sort] || sorts.latest },
    { $skip: (page - 1) * LIMIT },
    { $limit: LIMIT + 1 }, // one extra tells us if there is a next page
  ]);
  res.json({ posts: posts.slice(0, LIMIT), hasMore: posts.length > LIMIT });
});

router.post('/', auth, async (req, res) => {
  const text = String(req.body.text || '').trim();
  const image = String(req.body.image || '');
  if (!text && !image) return res.status(400).json({ message: 'Write something or add an image.' });
  if (image && !image.startsWith('data:image/')) return res.status(400).json({ message: 'Invalid image.' });
  if (text.length > 500) return res.status(400).json({ message: 'Keep it under 500 characters.' });
  res.status(201).json(await Post.create({ username: req.user.username, text, image }));
});

// Like if not liked yet, otherwise unlike
router.put('/:id/like', auth, async (req, res) => {
  const { username } = req.user;
  const liked = await Post.exists({ _id: req.params.id, likes: username });
  const change = liked ? { $pull: { likes: username } } : { $addToSet: { likes: username } };
  const post = await Post.findByIdAndUpdate(req.params.id, change, { new: true });
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  res.json(post);
});

router.post('/:id/comments', auth, async (req, res) => {
  const text = String(req.body.text || '').trim().slice(0, 300);
  if (!text) return res.status(400).json({ message: 'Comment is empty.' });
  const comment = { username: req.user.username, text };
  const post = await Post.findByIdAndUpdate(req.params.id, { $push: { comments: comment } }, { new: true });
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  res.json(post);
});

export default router;
