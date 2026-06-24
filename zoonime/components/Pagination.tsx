import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage, hasNext, basePath, extraParams = '' }: {
  currentPage: number;
  hasNext: boolean;
  basePath: string;
  extraParams?: string;
}) {
  const sep = basePath.includes('?') ? '&' : '?';
  const prev = currentPage > 1 ? `${basePath}${sep}page=${currentPage - 1}${extraParams}` : null;
  const next = hasNext ? `${basePath}${sep}page=${currentPage + 1}${extraParams}` : null;

  if (!prev && !next) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      {prev ? (
        <Link href={prev} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border hover:border-accent/50 text-sm font-medium transition-all">
          <ChevronLeft className="w-4 h-4" /> Prev
        </Link>
      ) : <div className="w-24" />}

      <span className="text-sm text-white/40 font-medium">Page {currentPage}</span>

      {next ? (
        <Link href={next} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-all glow-accent-sm">
          Next <ChevronRight className="w-4 h-4" />
        </Link>
      ) : <div className="w-24" />}
    </div>
  );
}
