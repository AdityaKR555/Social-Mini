import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import CreatePost from './CreatePost.jsx';
import ComposeButton from './ComposeButton.jsx';
import PostCard from './PostCard.jsx';

const TABS = [['latest', 'All posts'], ['liked', 'Most liked'], ['commented', 'Most commented']];

export default function Feed({ username }) {
  const [posts, setPosts] = useState([]);
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestId = useRef(0); // ignores old responses when tabs change quickly

  async function load(nextPage) {
    const id = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const data = await api(`/posts?page=${nextPage}&sort=${sort}`);
      if (id !== requestId.current) return;
      setPosts((old) => {
        if (nextPage === 1) return data.posts;
        const seen = new Set(old.map((p) => p._id)); // avoid duplicates
        return [...old, ...data.posts.filter((p) => !seen.has(p._id))];
      });
      setPage(nextPage);
      setHasMore(data.hasMore);
    } catch (err) {
      if (id === requestId.current) setError(err.message);
    }
    if (id === requestId.current) setLoading(false);
  }

  useEffect(() => { setPosts([]); setHasMore(false); load(1); }, [sort]);

  // Replace one post after a like or comment, without reloading the feed
  const updatePost = (updated) => setPosts((old) => old.map((p) => (p._id === updated._id ? updated : p)));

  return (
    <main className="container feed">
      <CreatePost onCreated={(post) => setPosts((old) => [post, ...old])} />
      <nav className="tabs">
        {TABS.map(([key, label]) => (
          <button key={key} className={sort === key ? 'tab active' : 'tab'} onClick={() => setSort(key)}>{label}</button>
        ))}
      </nav>
      {posts.map((post) => <PostCard key={post._id} post={post} username={username} onUpdate={updatePost} />)}
      {error && <p className="error">{error}</p>}
      {loading && <p className="muted center">Loading posts...</p>}
      {!loading && !error && posts.length === 0 && <p className="muted center">No posts yet. Write the first one.</p>}
      {!loading && hasMore && <button className="btn ghost" onClick={() => load(page + 1)}>Load more</button>}
      <ComposeButton />
    </main>
  );
}
