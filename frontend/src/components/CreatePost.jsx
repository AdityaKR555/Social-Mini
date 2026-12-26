import { useState } from 'react';
import { FiImage, FiSend, FiX } from 'react-icons/fi';
import { api } from '../api.js';
import { compressImage } from '../compressImage.js';

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function pickImage(e) {
    const file = e.target.files[0];
    e.target.value = ''; // lets the same file be picked again
    if (!file) return;
    try {
      setImage(await compressImage(file));
      setError('');
    } catch {
      setError('Could not read that image. Try a JPG or PNG.');
    }
  }

  async function submit() {
    setBusy(true);
    setError('');
    try {
      onCreated(await api('/posts', 'POST', { text, image }));
      setText('');
      setImage('');
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <section className="card" id="create-post">
      <h2>Create post</h2>
      <textarea placeholder="What's on your mind?" maxLength={500} rows={3} value={text} onChange={(e) => setText(e.target.value)}/>
      {image && (
        <div className="preview">
          <img src={image} alt="Selected" />
          <button className="icon-btn" onClick={() => setImage('')} aria-label="Remove image"><FiX /></button>
        </div>
      )}
      {error && <p className="error">{error}</p>}
      <div className="row">
        <label className="upload"><FiImage /> Photo
          <input type="file" accept="image/*" onChange={pickImage} />
        </label>
        <button className="btn" onClick={submit} disabled={busy || (!text.trim() && !image)}>
          <FiSend /> {busy ? 'Posting...' : 'Post'}
        </button>
      </div>
    </section>
  );
}
