import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();

function sendToken(res, user) {
  const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, username: user.username });
}

router.post('/signup', async (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!/^[a-z0-9_]{3,20}$/.test(username))
    return res.status(400).json({ message: 'Username: 3-20 letters, numbers or _' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email.' });
  if (password.length < 6) return res.status(400).json({ message: 'Password needs 6+ characters.' });

  if (await User.findOne({ $or: [{ email }, { username }] }))
    return res.status(400).json({ message: 'Email or username already taken.' });

  const user = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
  sendToken(res, user);
});

router.post('/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = await User.findOne({ email });
  const ok = user && (await bcrypt.compare(String(req.body.password || ''), user.password));
  if (!ok) return res.status(400).json({ message: 'Wrong email or password.' });
  sendToken(res, user);
});

export default router;
