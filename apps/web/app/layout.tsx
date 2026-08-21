import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WatchSync - Real-Time YouTube Lounge',
  description: 'Synchronized YouTube player with low latency and live chat.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#09090b] text-neutral-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}