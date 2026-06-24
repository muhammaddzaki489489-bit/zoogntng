import { getSearch } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { Search } from 'lucide-react';

export default async function SearchPage({ searchParams }: { searchParams?: any }) {
  const q = searchParams?.q || '';
  const page = parseInt(searchParams?.page || '1');
  const data = q ? await getSearch(q, page) : { items: [], currentPage: 1, hasNext: false };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-accent/20"><Search className="w-5 h-5 text-accent" /></div>
        <div>
          <h1 className="text-2xl font-bold">
            {q ? `Hasil: "${q}"` : 'Cari Anime'}
          </h1>
          {q && <p className="text-sm text-white/40">{data.items.length} anime ditemukan</p>}
        </div>
      </div>
      {data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
            {data.items.map((a, i) => <AnimeCard key={i} anime={a} />)}
          </div>
          <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath="/search" extraParams={`&q=${encodeURIComponent(q)}`} />
        </>
      ) : q ? (
        <div className="text-center py-20 text-white/30">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Tidak ada hasil untuk "{q}"</p>
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Ketik judul anime di search bar</p>
        </div>
      )}
    </div>
  );
}
