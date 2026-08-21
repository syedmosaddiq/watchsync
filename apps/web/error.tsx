'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-black text-neutral-100 flex flex-col items-center justify-center p-6 text-center font-sans">
      <h2 className="font-serif text-5xl uppercase tracking-tighter text-red-500">Sync Error Encountered</h2>
      <p className="font-sans text-xs uppercase tracking-widest text-neutral-400 mt-4 mb-8 max-w-md">
        An unexpected playback exception occurred. Try reconnecting to the socket engine.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-neutral-200 transition rounded"
        >
          Retry Connection
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 border border-neutral-800 text-white text-xs uppercase tracking-widest font-bold hover:bg-neutral-900 transition rounded"
        >
          Home
        </Link>
      </div>
    </main>
  );
}