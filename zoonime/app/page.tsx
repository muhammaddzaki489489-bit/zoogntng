import { getHome, getOngoing, getComplete, getNew, getGenre } from '@/lib/scraper';
import { Section } from '@/components/Section';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';

export default async function HomePage({ searchParams }: { searchParams?: any }) {
  const page = parseInt(searchParams?.page || '1');

  if (page > 1) {
    const data = await getHome(page);
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Anime Terbaru — Hal. {page}</h1>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {data.items.map((a, i) => <AnimeCard key={i} anime={a} />)}
        </div>
        <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath="/" />
      </div>
    );
  }

  const [home, ongoing, complete, newAnime, action, romance] = await Promise.all([
    getHome(1), getOngoing(1), getComplete(1), getNew(1), getGenre('action', 1), getGenre('romance', 1),
  ]);
  const [comedy, shounen] = await Promise.all([
    getGenre('comedy', 1), getGenre('shounen', 1),
  ]);

  return (
    <div className="flex flex-col gap-10">
      {/* Hero banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-accent/30 via-card to-dark border border-border p-8 md:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#6C63FF22_0%,_transparent_60%)]" />
        <div className="relative z-10">
          <p className="text-accent text-sm font-semibold mb-2 tracking-widest uppercase">🎌 Selamat Datang di</p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-3">
            Zoo<span className="text-accent">Nime</span>
          </h1>
          <p className="text-white/50 text-sm md:text-base max-w-md">
            Streaming anime sub Indonesia terlengkap. Gratis, cepat, dan selalu update.
          </p>
        </div>
      </div>

      <Section title="🔥 Terbaru" href="/new" items={home.items} />
      <Section title="📺 Ongoing" href="/ongoing" items={ongoing.items} />
      <Section title="✅ Completed" href="/complete" items={complete.items} />
      <Section title="⚡ Update Terbaru" href="/new" items={newAnime.items} />
      <Section title="👊 Action" href="/genre/action" items={action.items} />
      <Section title="💕 Romance" href="/genre/romance" items={romance.items} />
      <Section title="😂 Comedy" href="/genre/comedy" items={comedy.items} />
      <Section title="⚔️ Shounen" href="/genre/shounen" items={shounen.items} />

      <Pagination currentPage={1} hasNext={home.hasNext} basePath="/" />
    </div>
  );
}
