import { getEpisode } from '@/lib/scraper';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, List, AlertTriangle } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function EpisodePage({ params }: { params: any }) {
  const slug = params.slug;
  const ep = await getEpisode(slug);

  if (!ep.title && !ep.iframeUrl) notFound();

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-5">
      {/* Title row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-white leading-snug">{ep.title || 'Episode'}</h1>
        {ep.animeSlug && (
          <Link href={`/anime/${ep.animeSlug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold bg-card border border-border hover:border-accent/50 px-4 py-2 rounded-xl transition-all shrink-0">
            <List className="w-4 h-4" /> Semua Episode
          </Link>
        )}
      </div>

      {/* Player */}
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-border shadow-2xl">
        {ep.iframeUrl ? (
          <iframe src={ep.iframeUrl} allowFullScreen className="absolute inset-0 w-full h-full border-0" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/30">
            <AlertTriangle className="w-12 h-12" />
            <p className="text-sm">Video tidak tersedia</p>
          </div>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between">
        {ep.prevSlug ? (
          <Link href={`/episode/${ep.prevSlug}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border hover:border-accent/50 text-sm font-semibold transition-all">
            <ChevronLeft className="w-4 h-4" /> Ep Sebelumnya
          </Link>
        ) : <div />}

        {ep.nextSlug ? (
          <Link href={`/episode/${ep.nextSlug}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-all glow-accent-sm">
            Ep Selanjutnya <ChevronRight className="w-4 h-4" />
          </Link>
        ) : <div />}
      </div>

      {/* Episode List */}
      {ep.episodeList.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-accent inline-block" /> Daftar Episode
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-80 overflow-y-auto pr-1">
            {ep.episodeList.map((e, i) => (
              <Link key={i} href={`/episode/${e.slug}`}
                className={`p-2.5 rounded-xl border text-xs font-medium transition-all truncate ${
                  e.slug === slug
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-card text-white/60 hover:border-accent/40 hover:text-white'
                }`}>
                {e.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
