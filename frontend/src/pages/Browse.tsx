import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { tmdb, TmdbItem, GENRES_MOVIE } from '../api/tmdb';

export default function Browse() {
  const { category } = useParams<{ category: string }>();
  const [items, setItems] = useState<TmdbItem[]>([]);
  const [query, setQuery] = useState('');
  const [genreId, setGenreId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const mediaType: 'movie' | 'tv' = category === 'tv' ? 'tv' : 'movie';

  useEffect(() => {
    setLoading(true);
    const load = async () => {
      if (query.trim()) {
        const results = await tmdb.search(query.trim());
        setItems(results);
      } else if (genreId) {
        const results = await tmdb.byGenre(mediaType, genreId);
        setItems(results);
      } else if (category === 'trending') {
        setItems(await tmdb.trending('all'));
      } else if (category === 'tv') {
        setItems(await tmdb.popularTv());
      } else {
        setItems(await tmdb.popularMovies());
      }
      setLoading(false);
    };
    const debounce = setTimeout(load, 300);
    return () => clearTimeout(debounce);
  }, [category, query, genreId, mediaType]);

  const title =
    category === 'trending' ? 'Trending' : category === 'tv' ? 'TV Shows' : 'Movies';

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold">{title}</h1>
        <input
          type="search"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-3 py-2 bg-ps-surface border border-ps-card rounded focus:border-ps-accent focus:outline-none w-64"
        />
      </div>

      {category !== 'trending' && !query && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setGenreId(null)}
            className={`px-3 py-1 rounded text-sm ${
              genreId === null ? 'bg-ps-accent text-ps-bg' : 'bg-ps-surface'
            }`}
          >
            All
          </button>
          {GENRES_MOVIE.map((g) => (
            <button
              key={g.id}
              onClick={() => setGenreId(g.id)}
              className={`px-3 py-1 rounded text-sm ${
                genreId === g.id ? 'bg-ps-accent text-ps-bg' : 'bg-ps-surface'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="text-center text-ps-muted py-10">Loading...</div>
      ) : items.length === 0 ? (
        <div className="text-center text-ps-muted py-10">No results.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <MovieCard
              key={`${item.id}-${item.media_type || mediaType}`}
              item={item}
              defaultMediaType={mediaType}
            />
          ))}
        </div>
      )}
    </div>
  );
}
