import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { AnimeCard } from './AnimeCard';
import type { AnimeCard as AnimeCardType } from '@/lib/scraper';

export function Section({ title, href, items }: { title: string; href?: string; items: AnimeCardType[] }) {
  if (!items.length) return null;
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-accent inline-block" />
          {title}
        </h2>
        {href && (
          <Link href={href} className="text-xs text-accent hover:text-white flex items-center gap-1 transition-colors font-medium">
            Lihat Semua <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {items.slice(0, 15).map((anime, i) => (
          <div key={`${anime.slug}-${i}`} className="shrink-0 w-[130px] md:w-[150px]">
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>
    </section>
  );
}
