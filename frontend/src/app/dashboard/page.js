'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [token, setToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (!savedToken) {
      router.push('/login'); // Redirect if not logged in
    } else {
      setToken(savedToken);
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-white p-12">
      <div className="max-w-5xl mx-auto border-2 border-dashed border-slate-200 rounded-3xl p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Student Dashboard</h1>
          <button 
            onClick={() => { localStorage.clear(); router.push('/login'); }}
            className="px-6 py-2 bg-rose-50 text-rose-600 rounded-full font-bold hover:bg-rose-100 transition"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-indigo-50 p-6 rounded-2xl">
            <p className="text-indigo-600 font-bold">My Courses</p>
            <p className="text-3xl font-black text-indigo-900">12</p>
          </div>
          <div className="bg-emerald-50 p-6 rounded-2xl">
            <p className="text-emerald-600 font-bold">Assignments</p>
            <p className="text-3xl font-black text-emerald-900">04</p>
          </div>
          <div className="bg-amber-50 p-6 rounded-2xl">
            <p className="text-amber-600 font-bold">Grade Avg</p>
            <p className="text-3xl font-black text-amber-900">A-</p>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400 text-xs font-mono mb-2 uppercase tracking-widest">Active JWT Session Token</p>
          <code className="text-[10px] text-indigo-400 break-all leading-relaxed font-mono italic">
            {token}
          </code>
        </div>
      </div>
    </div>
  );
}