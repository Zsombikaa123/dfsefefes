import { Link } from 'react-router-dom';
import { IMG, TmdbItem } from '../api/tmdb';

interface Props {
  item: TmdbItem;
  defaultMediaType?: 'movie' | 'tv';
}

export default function MovieCard({ item, defaultMediaType = 'movie' }: Props) {
  const mediaType = item.media_type === 'tv' || item.media_type === 'movie'
    ? item.media_type
    : item.name && !item.title
    ? 'tv'
    : defaultMediaType;

  const title = item.title || item.name || 'Untitled';
  const year = (item.release_date || item.first_air_date || '').slice(0, 4);

  return (
    <Link
      to={`/watch/${mediaType}/${item.id}`}
      className="shrink-0 w-40 md:w-48 group"
    >
      <div className="relative aspect-[2/3] rounded overflow-hidden bg-ps-card ring-1 ring-transparent group-hover:ring-ps-accent transition">
        {item.poster_path ? (
          <img
            src={IMG(item.poster_path, 'w300')}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full text-ps-muted text-xs">
            No image
          </div>
        )}
        {item.vote_average > 0 && (
          <div className="absolute top-2 right-2 bg-black/70 text-xs px-1.5 py-0.5 rounded">
            {item.vote_average.toFixed(1)}
          </div>
        )}
      </div>
      <div className="mt-2">
        <div className="text-sm font-medium truncate">{title}</div>
        <div className="text-xs text-ps-muted">{year}</div>
      </div>
    </Link>
  );
}
