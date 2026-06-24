import { getSchedule } from '@/lib/scraper';
import Link from 'next/link';
import { Calendar } from 'lucide-react';

const DAY_COLORS: Record<string, string> = {
  Senin: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  Selasa: 'text-purple-400 border-purple-400/30 bg-purple-400/10',
  Rabu: 'text-green-400 border-green-400/30 bg-green-400/10',
  Kamis: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Jumat: 'text-orange-400 border-orange-400/30 bg-orange-400/10',
  Sabtu: 'text-pink-400 border-pink-400/30 bg-pink-400/10',
  Minggu: 'text-red-400 border-red-400/30 bg-red-400/10',
};

export default async function SchedulePage() {
  const schedule = await getSchedule();
  const days = Object.keys(schedule);

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-accent/20"><Calendar className="w-5 h-5 text-accent" /></div>
        <div>
          <h1 className="text-2xl font-bold">Jadwal Rilis</h1>
          <p className="text-sm text-white/40">Anime sub Indo per hari</p>
        </div>
      </div>

      {days.length > 0 ? (
        <div className="flex flex-col gap-8">
          {days.map(day => {
            const colorClass = DAY_COLORS[day] || 'text-accent border-accent/30 bg-accent/10';
            return (
              <div key={day}>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-sm font-bold mb-4 ${colorClass}`}>
                  <Calendar className="w-3.5 h-3.5" /> {day}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {schedule[day].map((anime, i) => (
                    <Link key={i} href={`/anime/${anime.slug}`}
                      className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border hover:border-accent/40 hover:bg-accent/5 transition-all group">
                      <div className="w-2 h-2 rounded-full bg-accent/60 group-hover:bg-accent shrink-0 transition-colors" />
                      <span className="text-sm text-white/70 group-hover:text-white transition-colors truncate">{anime.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Jadwal tidak tersedia</p>
        </div>
      )}
    </div>
  );
}
