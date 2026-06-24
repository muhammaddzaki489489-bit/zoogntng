import { GENRES } from '@/lib/scraper';
import Link from 'next/link';
import { Layers } from 'lucide-react';

export default function GenresPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-accent/20"><Layers className="w-5 h-5 text-accent" /></div>
        <div>
          <h1 className="text-2xl font-bold">Genre Anime</h1>
          <p className="text-sm text-white/40">Pilih genre favoritmu</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {GENRES.map(g => (
          <Link key={g.slug} href={`/genre/${g.slug}`}
            className="px-4 py-2 rounded-xl bg-card border border-border hover:border-accent/50 hover:bg-accent/10 hover:text-accent text-sm font-medium transition-all">
            {g.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
