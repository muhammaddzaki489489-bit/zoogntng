import { getDetail } from '@/lib/scraper';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, Calendar, Tv, ChevronRight, Play } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function AnimePage({ params }: { params: any }) {
  const slug = params.slug;
  let anime;
  try { anime = await getDetail(slug); } catch { notFound(); }
  if (!anime.title || anime.title === 'Unknown') notFound();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden border border-border bg-card mb-8">
        {/* BG blur poster */}
        {anime.poster && (
          <div className="absolute inset-0 opacity-10 blur-2xl scale-110">
            <Image src={anime.poster.startsWith('http') ? anime.poster : `https:${anime.poster}`} alt="" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
        )}
        <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 md:p-8">
          {/* Poster */}
          <div className="shrink-0 w-40 md:w-52 mx-auto md:mx-0">
            <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden border border-border shadow-2xl">
              {anime.poster ? (
                <Image src={anime.poster.startsWith('http') ? anime.poster : `https:${anime.poster}`} alt={anime.title} fill className="object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full bg-card flex items-center justify-center text-white/20 text-xs">No Image</div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <h1 className="text-2xl md:text-4xl font-black text-white leading-tight">{anime.title}</h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {anime.rating && (
                  <span className="flex items-center gap-1 text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2.5 py-1 rounded-lg text-xs font-bold">
                    <Star className="w-3 h-3 fill-yellow-400" /> {anime.rating}
                  </span>
                )}
                {anime.status && (
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${anime.status.toLowerCase().includes('ongoing') ? 'text-green-400 bg-green-400/10 border-green-400/20' : 'text-blue-400 bg-blue-400/10 border-blue-400/20'}`}>
                    {anime.status}
                  </span>
                )}
                {anime.type && (
                  <span className="flex items-center gap-1 text-white/60 bg-white/5 border border-border px-2.5 py-1 rounded-lg text-xs font-bold">
                    <Tv className="w-3 h-3" /> {anime.type}
                  </span>
                )}
              </div>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/50">
              {anime.released && <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {anime.released}</span>}
              {anime.duration && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {anime.duration}</span>}
              {anime.studio && <span>🎬 {anime.studio}</span>}
              {anime.totalEps && <span>📺 {anime.totalEps} Episode</span>}
            </div>

            {/* Genres */}
            {anime.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {anime.genres.map(g => (
                  <Link key={g.slug} href={`/genre/${g.slug}`}
                    className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium hover:bg-accent/20 transition-colors">
                    {g.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Synopsis */}
            {anime.synopsis && (
              <p className="text-sm text-white/60 leading-relaxed line-clamp-4">{anime.synopsis}</p>
            )}

            {/* Watch first ep */}
            {anime.episodes.length > 0 && (
              <div className="mt-auto">
                <Link href={`/episode/${anime.episodes[0].slug}`}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-bold px-5 py-2.5 rounded-xl transition-all glow-accent-sm text-sm">
                  <Play className="w-4 h-4 fill-white" /> Tonton Episode 1
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Episode List */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="w-1 h-5 rounded-full bg-accent inline-block" />
          Daftar Episode
          <span className="text-sm font-normal text-white/30 ml-1">({anime.episodes.length})</span>
        </h2>
        {anime.episodes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {anime.episodes.map((ep, i) => (
              <Link key={i} href={`/episode/${ep.slug}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-accent/40 hover:bg-accent/5 transition-all group">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent font-bold text-xs shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                  {ep.number}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80 group-hover:text-white truncate transition-colors">{ep.title}</p>
                  {ep.date && <p className="text-xs text-white/30 mt-0.5">{ep.date}</p>}
                </div>
                <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-accent shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-white/30 bg-card rounded-2xl border border-border">
            Belum ada episode tersedia.
          </div>
        )}
      </div>
    </div>
  );
}
