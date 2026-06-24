'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, Menu, X, Tv, Zap, CheckCircle, Calendar, Layers } from 'lucide-react';

const links = [
  { href: '/', label: 'Home', icon: Zap },
  { href: '/ongoing', label: 'Ongoing', icon: Tv },
  { href: '/complete', label: 'Complete', icon: CheckCircle },
  { href: '/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/genres', label: 'Genre', icon: Layers },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) { router.push(`/search?q=${encodeURIComponent(q.trim())}`); setOpen(false); }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-dark/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0">
          <span className="text-2xl font-black tracking-tight">
            <span className="text-white">Zoo</span><span className="text-accent">Nime</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 ml-6">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                pathname === l.href
                  ? 'bg-accent/20 text-accent'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}>
              <l.icon className="w-3.5 h-3.5" />
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form onSubmit={submit} className="hidden md:flex ml-auto items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 w-64 focus-within:border-accent/50 transition-colors">
          <Search className="w-4 h-4 text-white/30 shrink-0" />
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Cari anime..."
            className="bg-transparent text-sm outline-none w-full text-white placeholder-white/30"
          />
        </form>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden ml-auto p-2 rounded-lg hover:bg-white/5">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-dark/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-3">
          <form onSubmit={submit} className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 focus-within:border-accent/50">
            <Search className="w-4 h-4 text-white/30" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari anime..." className="bg-transparent text-sm outline-none w-full text-white placeholder-white/30" />
          </form>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                pathname === l.href ? 'bg-accent/20 text-accent' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}>
              <l.icon className="w-4 h-4" />
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
