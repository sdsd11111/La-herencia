"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const AdminPanel: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (username === 'admin' && password === 'admin123') {
      router.push('/admin/dashboard');
    } else {
      alert('Credenciales incorrectas');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Iniciar Sesión</h1>
      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="mb-2 p-2 border rounded-md w-64"
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mb-4 p-2 border rounded-md w-64"
      />
      <button
        onClick={handleLogin}
        className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-400"
      >
        Iniciar Sesión
      </button>
    </div>
  );
};

export default AdminPanel;