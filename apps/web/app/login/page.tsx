'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/lobby');
  };

  const handleGuest = () => {
    router.push('/lobby');
  };

  return (
    <main className="min-h-screen bg-black text-neutral-100 flex flex-col justify-between p-6 md:p-12 font-sans selection:bg-neutral-800">
      <header className="flex justify-between items-center w-full">
        <Link href="/" className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition">
          <ArrowLeft size={16} /> Back to Lounge
        </Link>
        <span className="font-serif text-lg tracking-tighter uppercase font-bold text-white">WatchSync</span>
      </header>

      <div className="w-full max-w-md mx-auto my-12 p-8 border border-neutral-800 bg-neutral-950/80 rounded-xl">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-tighter text-white">Sign In</h1>
          <p className="font-sans text-xs uppercase tracking-widest text-neutral-400 mt-2">
            Access your custom rooms & watch sessions
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@watchsync.live"
              className="w-full bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 rounded"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest text-neutral-400 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 rounded"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-white text-black font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition rounded"
          >
            Enter Lounge
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-neutral-800"></div></div>
          <span className="relative bg-neutral-950 px-3 text-[10px] uppercase tracking-widest text-neutral-500">OR</span>
        </div>

        <button
          onClick={handleGuest}
          type="button"
          className="w-full py-3 border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-sans text-xs uppercase tracking-[0.2em] transition flex items-center justify-center gap-2 rounded"
        >
          <UserCheck size={14} /> Continue As Guest
        </button>

        <p className="mt-8 text-center text-xs text-neutral-500 font-sans tracking-wide">
          Don't have an account?{' '}
          <Link href="/signup" className="text-white underline hover:opacity-80">
            Sign up
          </Link>
        </p>
      </div>

      <footer className="text-center text-[10px] uppercase tracking-widest text-neutral-600">
        © 2026 WatchSync Live Synchronization Systems
      </footer>
    </main>
  );
}