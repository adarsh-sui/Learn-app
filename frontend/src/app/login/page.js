'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Pointing to your Django backend
      const res = await axios.post('http://127.0.0.1:8000/users/login/', formData);
      localStorage.setItem('token', res.data.access); // Simple storage
      router.push('/dashboard'); 
    } catch (err) {
      alert("Login failed! Ensure your Django server is running and credentials are correct.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form onSubmit={handleLogin} className="p-10 bg-white shadow-2xl rounded-3xl w-full max-w-md border border-slate-200">
        <h2 className="text-3xl font-bold mb-8 text-center text-slate-800">Student Login</h2>
        <div className="space-y-4">
          <input 
            type="text" placeholder="Username" 
            className="w-full p-4 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-4 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-4 rounded-xl shadow-lg transform active:scale-95 transition">
            Sign In
          </button>
        </div>
        <p className="mt-6 text-center text-slate-500 text-sm">
          New student? <a href="/signup" className="text-indigo-600 font-semibold underline">Create account</a>
        </p>
      </form>
    </div>
  );
}