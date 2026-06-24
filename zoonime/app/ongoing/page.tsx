import { getOngoing } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { Tv } from 'lucide-react';

export default async function OngoingPage({ searchParams }: { searchParams?: any }) {
  const page = parseInt(searchParams?.page || '1');
  const data = await getOngoing(page);
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-accent/20"><Tv className="w-5 h-5 text-accent" /></div>
        <div>
          <h1 className="text-2xl font-bold">Anime Ongoing</h1>
          <p className="text-sm text-white/40">Anime yang masih tayang</p>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
        {data.items.map((a, i) => <AnimeCard key={i} anime={a} />)}
      </div>
      <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath="/ongoing" />
    </div>
  );
}
