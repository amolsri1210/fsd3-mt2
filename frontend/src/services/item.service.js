const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const getItems = (filters = {}) => { const q = new URLSearchParams(Object.entries(filters).filter(([,v]) => v)); return request(`/api/items${q.size ? `?${q}` : ''}`); };
export const getItem = id => request(`/api/items/${id}`);
export const createItem = body => request('/api/items', { method: 'POST', body: JSON.stringify(body) });
export const updateItem = (id, body) => request(`/api/items/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteItem = id => request(`/api/items/${id}`, { method: 'DELETE' });
export const getDashboard = () => request('/api/dashboard');
