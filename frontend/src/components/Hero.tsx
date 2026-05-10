import { Link } from 'react-router-dom';
import { IMG, TmdbItem } from '../api/tmdb';

interface Props {
  item: TmdbItem | null;
}

export default function Hero({ item }: Props) {
  if (!item) {
    return (
      <div className="h-[60vh] flex items-center justify-center bg-gradient-to-b from-ps-surface to-ps-bg">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to <span className="text-ps-accent">Prime/Slash</span>
          </h1>
          <p className="text-ps-muted max-w-2xl mx-auto">
            Discover thousands of movies and TV shows. Browse, search, and build your watchlist.
          </p>
        </div>
      </div>
    );
  }

  const title = item.title || item.name || '';
  const mediaType = item.media_type === 'tv' ? 'tv' : 'movie';

  return (
    <div className="relative h-[70vh] min-h-[400px] overflow-hidden">
      {item.backdrop_path && (
        <img
          src={IMG(item.backdrop_path, 'original')}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-ps-bg via-ps-bg/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ps-bg via-transparent to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 h-full flex items-end pb-16">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
          <p className="text-ps-muted mb-6 line-clamp-3">{item.overview}</p>
          <div className="flex gap-3">
            <Link
              to={`/watch/${mediaType}/${item.id}`}
              className="px-6 py-3 bg-ps-accent text-ps-bg rounded font-semibold hover:bg-ps-accentHover"
            >
              &#9654; Watch Trailer
            </Link>
            <Link
              to={`/watch/${mediaType}/${item.id}`}
              className="px-6 py-3 bg-ps-surface/80 text-white rounded font-semibold hover:bg-ps-card"
            >
              More Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
