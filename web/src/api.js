const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export function authHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  async login(email, password) {
    const res = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },
  async items() {
    const res = await fetch(`${API}/items`, { headers: { ...authHeader() } });
    return res.json();
  },
  async createItem(data) {
    const res = await fetch(`${API}/items`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader() }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error('Create failed');
    return res.json();
  },
  async updateItem(id, data) {
    const res = await fetch(`${API}/items/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', ...authHeader() }, body: JSON.stringify(data) });
    return res.json();
  },
  async deleteItem(id) {
    return fetch(`${API}/items/${id}`, { method: 'DELETE', headers: { ...authHeader() } });
  },
  async valueByCategory() {
    const res = await fetch(`${API}/reports/value-by-category`, { headers: { ...authHeader() } });
    return res.json();
  },
  async lowStock() {
    const res = await fetch(`${API}/reports/low-stock`, { headers: { ...authHeader() } });
    return res.json();
  }
};
