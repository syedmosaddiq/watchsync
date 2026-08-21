import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-neutral-100 flex flex-col items-center justify-center p-6 text-center font-sans">
      <h1 className="font-serif text-8xl md:text-9xl uppercase tracking-tighter text-white">404</h1>
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-neutral-400 mt-4 mb-8">
        Room or Route Not Found • The stream desynced
      </p>
      <Link
        href="/"
        className="flex items-center gap-2 px-8 py-3 bg-white text-black font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-neutral-200 transition rounded"
      >
        <ArrowLeft size={14} /> Back to Home
      </Link>
    </main>
  );
}