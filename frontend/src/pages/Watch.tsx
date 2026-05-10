import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tmdb, IMG } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';

interface Video {
  key: string;
  site: string;
  type: string;
  official: boolean;
}

interface Details {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  runtime?: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  genres: { id: number; name: string }[];
  videos?: { results: Video[] };
}

export default function Watch() {
  const { mediaType, id } = useParams<{ mediaType: 'movie' | 'tv'; id: string }>();
  const { user } = useAuth();
  const [details, setDetails] = useState<Details | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mediaType || !id) return;
    setLoading(true);
    tmdb
      .details(mediaType, id)
      .then((d) => setDetails(d))
      .finally(() => setLoading(false));
  }, [mediaType, id]);

  if (loading) {
    return <div className="text-center text-ps-muted py-20">Loading...</div>;
  }
  if (!details) {
    return <div className="text-center text-ps-muted py-20">Not found.</div>;
  }

  const title = details.title || details.name || '';
  const year = (details.release_date || details.first_air_date || '').slice(0, 4);

  const trailer =
    details.videos?.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official
    ) || details.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer');

  const canWatch = user && user.subscription !== 'none';

  return (
    <div>
      <div className="relative">
        {details.backdrop_path && (
          <img
            src={IMG(details.backdrop_path, 'original')}
            alt={title}
            className="w-full h-[40vh] md:h-[55vh] object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ps-bg via-ps-bg/60 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-6">
          {details.poster_path && (
            <img
              src={IMG(details.poster_path, 'w500')}
              alt={title}
              className="w-48 rounded-lg shadow-lg"
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
            <div className="text-ps-muted mt-2 flex flex-wrap gap-2 text-sm">
              {year && <span>{year}</span>}
              {details.runtime && <span>&middot; {details.runtime} min</span>}
              {details.number_of_seasons && (
                <span>
                  &middot; {details.number_of_seasons} season{details.number_of_seasons > 1 ? 's' : ''}
                </span>
              )}
              {details.vote_average > 0 && (
                <span>&middot; &#9733; {details.vote_average.toFixed(1)}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {details.genres.map((g) => (
                <span key={g.id} className="text-xs bg-ps-surface px-2 py-1 rounded">
                  {g.name}
                </span>
              ))}
            </div>
            <p className="mt-4 text-ps-muted leading-relaxed max-w-3xl">{details.overview}</p>
          </div>
        </div>

        <div className="mt-10">
          {!user ? (
            <div className="bg-ps-surface rounded-lg p-8 text-center">
              <h2 className="text-xl font-semibold mb-2">Sign in to watch</h2>
              <p className="text-ps-muted mb-4">Create an account or sign in to watch trailers and more.</p>
              <div className="flex justify-center gap-3">
                <Link to="/login" className="px-4 py-2 bg-ps-accent text-ps-bg rounded font-medium">
                  Sign In
                </Link>
                <Link to="/register" className="px-4 py-2 bg-ps-card rounded font-medium">
                  Sign Up
                </Link>
              </div>
            </div>
          ) : !canWatch ? (
            <div className="bg-ps-surface rounded-lg p-8 text-center">
              <h2 className="text-xl font-semibold mb-2">Subscribe to watch</h2>
              <p className="text-ps-muted mb-4">Choose a plan to unlock trailers and full access.</p>
              <Link to="/subscribe" className="px-4 py-2 bg-ps-accent text-ps-bg rounded font-medium">
                View Plans
              </Link>
            </div>
          ) : trailer ? (
            <div>
              <h2 className="text-2xl font-bold mb-4">Trailer</h2>
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={`${title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          ) : (
            <div className="bg-ps-surface rounded-lg p-8 text-center text-ps-muted">
              No trailer available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
