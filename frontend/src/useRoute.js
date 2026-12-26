import { useEffect, useState } from 'react';

export const go = (path) => { window.location.hash = path; };
const current = () => window.location.hash.slice(1) || '/';

// Tiny router: the page is decided by the part of the URL after #
export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const change = () => { setRoute(current()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return route;
}
