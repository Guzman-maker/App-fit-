import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function Register() {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiFetch<{ token: string; user: any }>("/api/auth/register", { method: 'POST', body: JSON.stringify({ name, email, password }) });
      login(res.token, res.user);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-glass flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md card glass-dark">
        <h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>
        {error && <div className="text-red-400 text-sm mb-2">{error}</div>}
        <input className="w-full mb-3 bg-white/5 rounded px-3 py-2" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} />
        <input className="w-full mb-3 bg-white/5 rounded px-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="w-full mb-4 bg-white/5 rounded px-3 py-2" type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
        <Button type="submit" className="w-full">Registrarme</Button>
      </form>
    </div>
  );
}
