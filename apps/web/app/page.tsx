"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [roomId, setRoomId] = useState("");
  const [activeFeature, setActiveFeature] = useState(0);

 const features = [
    {
      title: "01. YOUTUBE SYNC",
      description: "Paste any YouTube link. Playback, pause, and seeking state are mirrored across all screens in sub-50ms.",
      imgUrl: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "02. REAL-TIME LAB",
      description: "Chat, send emojis, and react live without leaving the video player. A unified co-watching lounge for the crew.",
      imgUrl: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "03. GUEST ACCESS",
      description: "Jump into a watch session instantly via deep link or room code. Zero authentication required to stream together.",
      imgUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "04. DRIFT ENGINE",
      description: "Built-in micro latency correction prevents audio and video desynchronization across varying network speeds.",
      imgUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  const handleJoinOrCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const id = roomId.trim() || Math.random().toString(36).substring(2, 8);
    router.push(`/room/${id}`);
  };

  return (
    <main className="min-h-screen bg-black text-neutral-100 transition-colors duration-300 overflow-x-hidden selection:bg-neutral-800 selection:text-white">

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-8 pb-16">
        
        {/* Clean Navbar */}
        <nav className="w-full flex justify-between items-center z-20 pb-8 border-b border-neutral-900">
          <div className="font-serif text-2xl tracking-tighter uppercase font-bold text-white">
            WatchSync
          </div>
          <div className="flex gap-6 md:gap-10 font-sans text-xs uppercase tracking-[0.2em] items-center">
            <Link href="/lobby" className="hover:opacity-50 transition">
              Lobby
            </Link>
            <Link href="#features" className="hover:opacity-50 transition">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:opacity-50 transition">
              Guide
            </Link>
          </div>
        </nav>

        {/* Hero Body Content */}
        <div className="my-auto py-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 z-10">
          <div className="space-y-6 max-w-2xl">
            <h1 className="text-5xl sm:text-7xl lg:text-[7.5rem] font-serif uppercase tracking-tighter leading-[0.95] text-white">
              Watch <br />
              <span className="italic opacity-80">Together.</span><br />
              Live.
            </h1>
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.25em] text-neutral-400 max-w-md pt-2">
              The high-fidelity synchronization engine for absolute YouTube harmony.
            </p>

            {/* Room Form */}
            <form onSubmit={handleJoinOrCreate} className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="text"
                placeholder="ENTER ROOM CODE"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="bg-neutral-900/90 border border-neutral-800 px-4 py-3 text-xs uppercase tracking-[0.2em] text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 flex-1"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-black font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition active:scale-95 shrink-0"
              >
                Join / Create
              </button>
            </form>
          </div>

          {/* Right Side Visual & Action */}
          <div className="flex flex-col items-start lg:items-end gap-6 self-center lg:self-end">
            <svg viewBox="0 0 100 100" className="w-20 h-20 md:w-28 md:h-28 animate-spin" style={{ animationDuration: '20s' }}>
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-20" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="2" fill="currentColor" />
              <path d="M50 5 L50 15 M50 95 L50 85 M5 50 L15 50 M95 50 L85 50" stroke="currentColor" strokeWidth="1" />
            </svg>

            <Link
              href="/lobby"
              className="px-8 py-4 bg-white text-black font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition text-center"
            >
              Enter The Lobby
            </Link>
          </div>
        </div>

        {/* Subtle Bottom Meta */}
        <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-neutral-600 pt-4 border-t border-neutral-900">
          <span>01 / SYNCHRONIZED ENGINE</span>
          <span>LATENCY &lt; 50MS</span>
        </div>
      </section>

     {/* MOVING TICKER / MARQUEE */}
<div className="border-y border-neutral-800 bg-neutral-950 py-3 overflow-hidden select-none">
  <div className="animate-marquee flex items-center gap-9 whitespace-nowrap text-xl font-mono tracking-[0.25em] text-neutral-400 uppercase">
    <span>Sync Your Stream</span>
    <span className="text-neutral-700">///</span>
    <span>Zero Drift Engine</span>
    <span className="text-neutral-700">///</span>
    <span>Pure Video Sync</span>
    <span className="text-neutral-700">///</span>
    <span>Instant WebSocket Lounge</span>
    <span className="text-neutral-700">///</span>
    <span>Sub-50ms Latency</span>
    <span className="text-neutral-700">///</span>

    {/* Exact Duplicate for seamless endless loop */}
    <span>Sync Your Stream</span>
    <span className="text-neutral-700">///</span>
    <span>Zero Drift Engine</span>
    <span className="text-neutral-700">///</span>
    <span>Pure Video Sync</span>
    <span className="text-neutral-700">///</span>
    <span>Instant WebSocket Lounge</span>
    <span className="text-neutral-700">///</span>
    <span>Sub-50ms Latency</span>
    <span className="text-neutral-700">///</span>
  </div>
</div>

      {/* 3. THE FEATURES (Interactive Split Screen) */}
      <section id="features" className="py-24 px-6 md:px-12 lg:px-24 min-h-screen flex items-center">
        <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-24">
          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-12">
            <h2 className="font-sans text-[10px] uppercase tracking-widest text-neutral-500 mb-8 border-b border-neutral-800 pb-4">
              The Architecture of Sync
            </h2>

            <div className="space-y-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="group cursor-pointer"
                  onMouseEnter={() => setActiveFeature(idx)}
                  onClick={() => setActiveFeature(idx)}
                >
                  <h3 className={`font-serif text-4xl md:text-6xl uppercase tracking-tighter transition-opacity duration-300 ${activeFeature === idx ? 'opacity-100 text-white' : 'opacity-30 text-neutral-400'}`}>
                    {feature.title}
                  </h3>
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeFeature === idx ? 'max-h-40 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="font-sans text-xs md:text-sm uppercase tracking-widest text-neutral-400 max-w-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-0 relative bg-neutral-950 border border-neutral-800 overflow-hidden">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${activeFeature === idx ? 'opacity-100 grayscale-0' : 'opacity-0 grayscale'}`}
                style={{
                  backgroundImage: `url(${feature.imgUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-black/40" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW TO START */}
      <section id="how-it-works" className="py-24 bg-neutral-950 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <h2 className="font-serif text-5xl md:text-7xl uppercase tracking-tighter text-white">Three Steps.</h2>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-neutral-500 mt-6">Zero Friction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              { num: "01", title: "Create Lounge", desc: "Pick a room name or generate an instant session." },
              { num: "02", title: "Share Link", desc: "Broadcast your session URL to your watch party." },
              { num: "03", title: "Paste Video", desc: "The engine handles frame-accurate sync across all screens." }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-6">
                <span className="font-serif text-6xl text-neutral-800 italic">{step.num}</span>
                <div className="w-12 h-[1px] bg-neutral-700" />
                <h4 className="font-sans text-sm uppercase tracking-widest font-bold text-white">{step.title}</h4>
                <p className="font-sans text-xs uppercase tracking-wide text-neutral-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-32 px-6 flex flex-col items-center justify-center text-center border-t border-neutral-800 bg-black">
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter mb-12 text-white">
          Ready to sync<br /><span className="italic opacity-80">the stream?</span>
        </h2>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/lobby"
            className="px-12 py-5 bg-white text-black font-sans text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform"
          >
            Explore Public Lounges
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-12 py-5 border border-neutral-800 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-900 transition-colors"
          >
            Back to Top
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center px-6 md:px-12 font-sans text-[10px] uppercase tracking-widest text-neutral-500 bg-black">
        <span>© {new Date().getFullYear()} WatchSync. All rights reserved.</span>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white transition-colors">Low-Latency WebSockets</span>
          <span className="hover:text-white transition-colors">YouTube Player API</span>
        </div>
      </footer>

    </main>
  );
}