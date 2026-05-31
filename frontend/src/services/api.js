const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export async function api(path, options = {}) {
  const token = localStorage.getItem('roadwise_token');
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Request failed');
  }
  if (res.status === 204) return null;
  return res.json();
}
