const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// One helper for every backend call
export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { // token expired
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.reload();
  }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
