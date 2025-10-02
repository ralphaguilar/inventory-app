import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function App() {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };
  return (
    <div className="min-h-screen">
      <nav className="flex gap-4 p-4 shadow">
        <Link to="/">Dashboard</Link>
        <Link to="/items">Items</Link>
        <button onClick={logout} className="ml-auto">Logout</button>
      </nav>
      <main className="p-6 max-w-5xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
