import { getGenre, GENRES } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';

export default async function GenrePage({ params, searchParams }: { params: any; searchParams?: any }) {
  const slug = params.slug;
  const page = parseInt(searchParams?.page || '1');
  const data = await getGenre(slug, page);
  const genre = GENRES.find(g => g.slug === slug);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Genre: {genre?.name || slug}</h1>
        <p className="text-sm text-white/40 mt-1">Anime bergenre {genre?.name || slug}</p>
      </div>
      {data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
            {data.items.map((a, i) => <AnimeCard key={i} anime={a} />)}
          </div>
          <Pagination currentPage={data.currentPage} hasNext={data.hasNext} basePath={`/genre/${slug}`} />
        </>
      ) : (
        <div className="text-center py-20 text-white/30">Tidak ada anime ditemukan.</div>
      )}
    </div>
  );
}
