import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin123_');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function onSubmit(e){
    e.preventDefault();
    try {
      const { token } = await api.login(email, password);
      localStorage.setItem('token', token);
      navigate('/');
    } catch (e) { setError(e.message); }
  }

  return (
    <div className="max-w-sm mx-auto mt-24">
      <h1 className="text-2xl mb-4">Sign in</h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input className="border p-2" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input className="border p-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        {error && <p className="text-red-600">{error}</p>}
        <button className="border p-2" type="submit">Login</button>
      </form>
    </div>
  );
}
