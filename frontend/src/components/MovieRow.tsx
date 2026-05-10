import { useRef } from 'react';
import { TmdbItem } from '../api/tmdb';
import MovieCard from './MovieCard';

interface Props {
  title: string;
  items: TmdbItem[];
  defaultMediaType?: 'movie' | 'tv';
}

export default function MovieRow({ title, items, defaultMediaType }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!ref.current) return;
    const amount = ref.current.clientWidth * 0.8;
    ref.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  if (!items.length) return null;

  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-3 px-4 md:px-8">
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-ps-surface hover:bg-ps-card"
            aria-label="Scroll left"
          >
            &#8592;
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-ps-surface hover:bg-ps-card"
            aria-label="Scroll right"
          >
            &#8594;
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="scroll-row flex gap-3 overflow-x-auto px-4 md:px-8 pb-3"
      >
        {items.map((item) => (
          <MovieCard key={`${item.id}-${item.media_type || ''}`} item={item} defaultMediaType={defaultMediaType} />
        ))}
      </div>
    </section>
  );
}
