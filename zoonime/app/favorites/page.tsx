'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Fav { slug: string; title: string; poster: string | null }

export default function FavoritesPage() {
  const [favs, setFavs] = useState<Fav[]>([]);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem('zoonime_favs') || '[]')); } catch { }
  }, []);

  function remove(slug: string) {
    const updated = favs.filter(f => f.slug !== slug);
    setFavs(updated);
    localStorage.setItem('zoonime_favs', JSON.stringify(updated));
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-pink-500/20"><Heart className="w-5 h-5 text-pink-400" /></div>
        <div>
          <h1 className="text-2xl font-bold">Favorit Saya</h1>
          <p className="text-sm text-white/40">{favs.length} anime tersimpan</p>
        </div>
      </div>
      {favs.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {favs.map(f => (
            <div key={f.slug} className="relative group">
              <Link href={`/anime/${f.slug}`}>
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-card border border-border group-hover:border-accent/50 transition-all">
                  {f.poster ? (
                    <Image src={f.poster.startsWith('http') ? f.poster : `https:${f.poster}`} alt={f.title} fill className="object-cover" referrerPolicy="no-referrer" />
                  ) : <div className="w-full h-full flex items-center justify-center text-white/20 text-xs">No Image</div>}
                </div>
                <p className="mt-1.5 text-xs font-medium text-white/70 line-clamp-2">{f.title}</p>
              </Link>
              <button onClick={() => remove(f.slug)}
                className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-black/60 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">
          <Heart className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Belum ada favorit tersimpan</p>
          <Link href="/" className="mt-4 inline-block text-accent text-sm hover:underline">Jelajahi anime</Link>
        </div>
      )}
    </div>
  );
}
