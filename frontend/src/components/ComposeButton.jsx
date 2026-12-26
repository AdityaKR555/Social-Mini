import { useEffect, useState } from 'react';
import { FiEdit2 } from 'react-icons/fi';

// Floating pencil button that appears after scrolling down
export default function ComposeButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function openComposer() {
    const box = document.getElementById('create-post');
    box.querySelector('textarea').focus({ preventScroll: true });
    box.scrollIntoView({ block: 'start' }); // smoothness comes from CSS
  }

  if (!show) return null;
  return <button className="fab" onClick={openComposer} aria-label="Create post"><FiEdit2 /></button>;
}
