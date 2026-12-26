import { useEffect, useState } from 'react';
import { FiLogOut } from 'react-icons/fi';
import { go, useRoute } from './useRoute.js';
import Landing from './components/Landing.jsx';
import AuthPage from './components/AuthPage.jsx';
import Feed from './components/Feed.jsx';
import Avatar from './components/Avatar.jsx';
import Logo from './components/Logo.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';

export default function App() {
  const route = useRoute();
  const [username, setUsername] = useState(localStorage.getItem('username'));
  const [confirming, setConfirming] = useState(false);

  // Public pages: / , /login , /signup. Private page: /feed
  let page = route;
  if (!['/', '/login', '/signup', '/feed'].includes(page)) page = '/';
  if (page === '/feed' && !username) page = '/login';
  if ((page === '/login' || page === '/signup') && username) page = '/feed';

  // keep the URL matching the page that is shown
  useEffect(() => { if (page !== route) window.location.replace(`#${page}`); }, [page, route]);

  function handleLogin(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    setUsername(data.username);
    go('/feed');
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username'); // theme choice stays saved
    setConfirming(false);
    setUsername(null);
    go('/');
  }

  return (
    <>
      <header className="topbar">
        <div className="wide row">
          <a href="#/" className="brand"><Logo /> Social Mini</a>
          <div className="row gap">
            <ThemeToggle />
            {page === '/feed' && (
              <>
                <Avatar name={username} />
                <button className="icon-btn" onClick={() => setConfirming(true)} aria-label="Log out"><FiLogOut /></button>
              </>
            )}
          </div>
        </div>
      </header>
      {page === '/' && <Landing username={username} />}
      {(page === '/login' || page === '/signup') && <AuthPage key={page} isSignup={page === '/signup'} onLogin={handleLogin} />}
      {page === '/feed' && <Feed username={username} />}
      {confirming && <ConfirmModal onCancel={() => setConfirming(false)} onConfirm={handleLogout} />}
    </>
  );
}
