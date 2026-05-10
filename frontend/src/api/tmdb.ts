const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = 'https://api.themoviedb.org/3';

export const IMG = (path: string | null, size: 'w300' | 'w500' | 'w780' | 'original' = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : '';

export interface TmdbItem {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
}

async function get(path: string, params: Record<string, string> = {}) {
  if (!TMDB_KEY) {
    console.warn('TMDB API key missing. Set VITE_TMDB_API_KEY in frontend/.env');
    return { results: [] };
  }
  const qs = new URLSearchParams({ api_key: TMDB_KEY, language: 'en-US', ...params });
  const res = await fetch(`${BASE}${path}?${qs}`);
  if (!res.ok) throw new Error('TMDB request failed');
  return res.json();
}

export const tmdb = {
  trending: (mediaType: 'all' | 'movie' | 'tv' = 'all') =>
    get(`/trending/${mediaType}/week`).then((r) => r.results as TmdbItem[]),
  popularMovies: () => get('/movie/popular').then((r) => r.results as TmdbItem[]),
  topRatedMovies: () => get('/movie/top_rated').then((r) => r.results as TmdbItem[]),
  popularTv: () => get('/tv/popular').then((r) => r.results as TmdbItem[]),
  topRatedTv: () => get('/tv/top_rated').then((r) => r.results as TmdbItem[]),
  byGenre: (mediaType: 'movie' | 'tv', genreId: number) =>
    get(`/discover/${mediaType}`, { with_genres: String(genreId) }).then(
      (r) => r.results as TmdbItem[]
    ),
  search: (query: string) =>
    get('/search/multi', { query }).then((r) => r.results as TmdbItem[]),
  details: (mediaType: 'movie' | 'tv', id: string) =>
    get(`/${mediaType}/${id}`, { append_to_response: 'videos' }),
};

export const GENRES_MOVIE = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
];
