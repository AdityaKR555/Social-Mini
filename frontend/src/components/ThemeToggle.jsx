import { useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; // CSS colors change with this
    localStorage.setItem('theme', next);
    setTheme(next);
  }

  return (
    <button className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Use light mode' : 'Use dark mode'}>
      {theme === 'dark' ? <FiSun /> : <FiMoon />}
    </button>
  );
}
