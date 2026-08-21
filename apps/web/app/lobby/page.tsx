'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Radio, Plus, ArrowRight, Sparkles, Tv } from 'lucide-react';

export default function LobbyPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<any[]>([]); // Khali list: koi fake/dummy room nahi
  const [customRoomName, setCustomRoomName] = useState('');

  const createRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const roomId = customRoomName.trim()
      ? customRoomName.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-')
      : `lounge-${Math.floor(1000 + Math.random() * 9000)}`;

    router.push(`/room/${roomId}`);
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 font-sans selection:bg-neutral-800 selection:text-white flex flex-col">
      {/* Top Header */}
      <header className="h-16 border-b border-neutral-800 px-6 md:px-12 flex items-center justify-between bg-black z-30 shrink-0">
        <div className="flex items-center gap-3">
          <Radio size={18} className="text-red-500 animate-pulse" />
          <Link href="/" className="font-serif text-xl font-bold tracking-tighter uppercase text-white">
            WatchSync <span className="text-neutral-500 font-sans text-xs tracking-widest uppercase">/// Lobby</span>
          </Link>
        </div>
        <Link
          href="/"
          className="text-neutral-500 hover:text-white text-xs font-mono uppercase tracking-widest transition-colors"
        >
          Return Home
        </Link>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-12 flex flex-col">
        {/* Create / Join Form */}
        <div className="border border-neutral-800 bg-neutral-950 p-6 md:p-8 mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block mb-2">
            Instant Deployment
          </span>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
            Create or Enter a Live Lounge
          </h1>
          <form onSubmit={createRoom} className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <input
              type="text"
              placeholder="ENTER CUSTOM ROOM NAME (OPTIONAL)..."
              value={customRoomName}
              onChange={(e) => setCustomRoomName(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-800 px-4 py-3 text-xs font-mono uppercase tracking-wider text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500"
            />
            <button
              type="submit"
              className="bg-white text-black px-6 py-3 text-xs font-sans uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Plus size={14} /> Create Lounge
            </button>
          </form>
        </div>

        {/* Lounges List */}
        <div>
          <div className="flex items-center justify-between mb-6 border-b border-neutral-900 pb-3">
            <h2 className="text-sm font-mono uppercase tracking-widest text-neutral-400">
              Active Lounges ({rooms.length})
            </h2>
            <span className="text-[10px] font-mono text-neutral-600 uppercase flex items-center gap-1.5">
              <Sparkles size={12} /> WebSocket Synchronized
            </span>
          </div>

          {rooms.length === 0 ? (
            <div className="border border-dashed border-neutral-800 p-12 text-center flex flex-col items-center justify-center bg-neutral-950/40">
              <Tv size={32} className="text-neutral-700 mb-3" />
              <p className="font-serif text-lg text-neutral-400 mb-1">No active lounges right now</p>
              <p className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                Create a lounge above to start watching with friends.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rooms.map((r) => (
                <Link
                  key={r.id}
                  href={`/room/${r.id}`}
                  className="border border-neutral-800 bg-neutral-950 p-5 hover:border-neutral-600 transition group flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-serif text-base text-white font-bold mb-1">{r.name}</h3>
                    <p className="text-[10px] font-mono text-neutral-500 uppercase">Room ID: {r.id}</p>
                  </div>
                  <ArrowRight size={16} className="text-neutral-600 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}