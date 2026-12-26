import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';

const app = express();

const clientUrl = process.env.CLIENT_URL?.replace(/["'\s]/g, '').replace(/\/+$/, '');
console.log('Allowed origin:', clientUrl);
app.use(cors({ origin: clientUrl }));

app.use(express.json({ limit: '2mb' })); // bigger limit because images are sent as text

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Express 5 sends errors from async routes here automatically
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: 'Something went wrong. Please try again.' });
});

await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
