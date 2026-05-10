import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { tmdb, TmdbItem } from '../api/tmdb';

export default function Home() {
  const [hero, setHero] = useState<TmdbItem | null>(null);
  const [trending, setTrending] = useState<TmdbItem[]>([]);
  const [popularMovies, setPopularMovies] = useState<TmdbItem[]>([]);
  const [topMovies, setTopMovies] = useState<TmdbItem[]>([]);
  const [popularTv, setPopularTv] = useState<TmdbItem[]>([]);
  const [topTv, setTopTv] = useState<TmdbItem[]>([]);

  useEffect(() => {
    tmdb.trending('all').then((items) => {
      setTrending(items);
      if (items.length) setHero(items[0]);
    });
    tmdb.popularMovies().then(setPopularMovies);
    tmdb.topRatedMovies().then(setTopMovies);
    tmdb.popularTv().then(setPopularTv);
    tmdb.topRatedTv().then(setTopTv);
  }, []);

  return (
    <div>
      <Hero item={hero} />
      <MovieRow title="Trending Now" items={trending} />
      <MovieRow title="Popular Movies" items={popularMovies} defaultMediaType="movie" />
      <MovieRow title="Top Rated Movies" items={topMovies} defaultMediaType="movie" />
      <MovieRow title="Popular TV Shows" items={popularTv} defaultMediaType="tv" />
      <MovieRow title="Top Rated TV Shows" items={topTv} defaultMediaType="tv" />
    </div>
  );
}
