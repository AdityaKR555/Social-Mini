import { useState } from 'react';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import { api } from '../api.js';

export default function AuthPage({ isSignup, onLogin }) {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onLogin(await api(isSignup ? '/auth/signup' : '/auth/login', 'POST', form));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <form className="card" onSubmit={submit}>
        <h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1>
        <p className="muted">Share posts, like and comment.</p>
        {isSignup && (
          <label className="field"><FiUser />
            <input name="username" placeholder="Username" value={form.username} onChange={change} required />
          </label>
        )}
        <label className="field"><FiMail />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        </label>
        <label className="field"><FiLock />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} required minLength={6} />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}</button>
        <a className="link" href={isSignup ? '#/login' : '#/signup'}>
          {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
        </a>
      </form>
    </main>
  );
}
