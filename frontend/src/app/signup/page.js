'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Connects to your Django registration endpoint
      await axios.post('http://127.0.0.1:8000/users/register/', formData);
      
      // Redirect to login after successful account creation
      router.push('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed. Try a different username or check your backend connection.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form 
        onSubmit={handleSignup} 
        className="p-10 bg-white shadow-2xl rounded-3xl w-full max-w-md border border-slate-200"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-slate-800">Create Account</h2>
        <p className="text-center text-slate-500 mb-8">Join the student portal today</p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Username" 
            required
            className="w-full p-4 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            required
            className="w-full p-4 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" 
            placeholder="Password" 
            required
            className="w-full p-4 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-4 rounded-xl shadow-lg transform active:scale-95 transition mt-4">
            Sign Up
          </button>
        </div>

        <p className="mt-6 text-center text-slate-500 text-sm">
          Already have an account? <Link href="/login" className="text-emerald-600 font-semibold underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}