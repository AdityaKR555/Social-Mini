import { useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { FiHeart, FiMessageCircle, FiSend } from 'react-icons/fi';
import { api } from '../api.js';
import Avatar from './Avatar.jsx';

export default function PostCard({ post, username, onUpdate }) {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const liked = post.likes.includes(username);

  async function toggleLike() {
    setBusy(true);
    setError('');
    // update the screen first, then confirm with the server
    const likes = liked ? post.likes.filter((u) => u !== username) : [...post.likes, username];
    onUpdate({ ...post, likes });
    try {
      onUpdate(await api(`/posts/${post._id}/like`, 'PUT'));
    } catch (err) {
      onUpdate(post); // undo
      setError(err.message);
    }
    setBusy(false);
  }

  async function addComment(e) {
    e.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    setError('');
    try {
      onUpdate(await api(`/posts/${post._id}/comments`, 'POST', { text: comment }));
      setComment('');
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <article className="card">
      <div className="row start gap">
        <Avatar name={post.username} />
        <div>
          <strong>@{post.username}</strong>
          <small className="muted">{new Date(post.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</small>
        </div>
      </div>
      {post.text && <p className="text">{post.text}</p>}
      {post.image && <img className="post-img" src={post.image} alt={`Posted by ${post.username}`} loading="lazy" />}
      <div className="actions">
        <button className={liked ? 'action liked' : 'action'} onClick={toggleLike} disabled={busy}>
          {liked ? <FaHeart /> : <FiHeart />} {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}
        </button>
        <button className="action" onClick={() => setOpen(!open)}>
          <FiMessageCircle /> {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
        </button>
      </div>
      {post.likes.length > 0 && <small className="muted">Liked by {post.likes.join(', ')}</small>}
      {error && <p className="error">{error}</p>}
      {open && (
        <div className="comments">
          {post.comments.map((c) => <p key={c._id}><strong>{c.username}</strong> {c.text}</p>)}
          <form className="field" onSubmit={addComment}>
            <input placeholder="Write a comment" maxLength={300} value={comment} onChange={(e) => setComment(e.target.value)} />
            <button className="icon-btn" disabled={busy} aria-label="Send comment"><FiSend /></button>
          </form>
        </div>
      )}
    </article>
  );
}
