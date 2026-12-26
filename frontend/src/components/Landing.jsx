import { FiHeart, FiImage, FiMessageCircle } from 'react-icons/fi';
import Avatar from './Avatar.jsx';

export default function Landing({ username }) {
  return (
    <main className="wide hero">
      <section>
        <h1>Small posts. Real conversations.</h1>
        <p className="muted">Share a thought or a photo, then see what others like and say about it.</p>
        <div className="hero-buttons">
          {username
            ? <a className="btn" href="#/feed">Go to your feed</a>
            : <><a className="btn" href="#/signup">Create account</a><a className="btn ghost" href="#/login">Log in</a></>}
        </div>
      </section>
      <div className="card sample" aria-hidden="true">
        <div className="row start gap"><Avatar name="riya" /><div><strong>@riya</strong><small className="muted">Example post</small></div></div>
        <p>Finally finished my first project. Time for chai.</p>
        <div className="sample-photo"><FiImage /></div>
        <div className="row start gap muted"><FiHeart /> 12 likes <FiMessageCircle /> 3 comments</div>
      </div>
    </main>
  );
}
