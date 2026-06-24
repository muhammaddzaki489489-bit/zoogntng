import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'ZooNime – Nonton Anime Sub Indo',
  description: 'Streaming anime sub Indonesia terlengkap dan terbaru di ZooNime.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-dark text-white">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6 pt-20">
          {children}
        </main>
        <footer className="border-t border-border mt-16 py-8 text-center text-sm text-white/30">
          <p>© 2025 <span className="text-accent font-semibold">ZooNime</span> — Streaming Anime Sub Indo</p>
        </footer>
      </body>
    </html>
  );
}
