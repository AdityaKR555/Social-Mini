import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  username: { type: String, required: true },
  text: { type: String, default: '', maxlength: 500 },
  image: { type: String, default: '' }, // compressed image as a data URL
  likes: [String], // usernames who liked
  comments: [{ username: String, text: String, createdAt: { type: Date, default: Date.now } }],
}, { timestamps: true });

export default mongoose.model('Post', postSchema);
