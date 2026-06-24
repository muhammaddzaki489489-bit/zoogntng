import { getComplete } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { CheckCircle } from 'lucide-react';

export default async function CompletePage({ searchParams }: { searchParams?: any }) {
  const page = parseInt(searchParams?.page || '1');
  const data = await getComplete(page);
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-green-500/20"><CheckCircle className="w-5 h-5 text-green-400" /></div>
        <div>
          <h1 className="text-2xl font-bold">Anime Complete</h1>
          <p className="text-sm text-white/40">Anime yang sudah tamat</p>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
        {data.items.map((a, i) => <AnimeCard key={i} anime={a} />)}
      </div>
      <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath="/complete" />
    </div>
  );
}
