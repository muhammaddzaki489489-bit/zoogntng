import Image from 'next/image';
import Link from 'next/link';
import type { AnimeCard } from '@/lib/scraper';

export function AnimeCard({ anime }: { anime: AnimeCard }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="group block">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-card border border-border transition-all duration-300 group-hover:border-accent/50 group-hover:shadow-lg group-hover:shadow-accent/10 group-hover:-translate-y-1">
        {anime.poster ? (
          <Image
            src={anime.poster.startsWith('http') ? anime.poster : `https:${anime.poster}`}
            alt={anime.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/20 text-xs">No Image</div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Episode badge */}
        {anime.episode && (
          <div className="absolute top-2 left-2 bg-accent/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-sm">
            {anime.episode}
          </div>
        )}
        {/* Score badge */}
        {anime.score && (
          <div className="absolute top-2 right-2 bg-black/60 text-yellow-400 text-[10px] font-bold px-1.5 py-0.5 rounded-md backdrop-blur-sm flex items-center gap-0.5">
            ★ {anime.score}
          </div>
        )}
      </div>
      <div className="mt-2 px-0.5">
        <h3 className="text-xs font-semibold text-white/80 group-hover:text-white transition-colors line-clamp-2 leading-snug">
          {anime.title}
        </h3>
      </div>
    </Link>
  );
}
