import axios from 'axios';
import type { Movie } from '../types/movie';

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

const movieInstance = axios.create({
  baseURL: 'https://api.themoviedb.org/3/search',
});

const token = import.meta.env.VITE_TMDB_TOKEN;

interface SearchMovie {
  searchMovieValue: string;
}

export const fetchMovies = async ({
  searchMovieValue,
}: SearchMovie): Promise<Movie[]> => {
  const response = await movieInstance.get<TMDBResponse<Movie>>('/movie', {
    params: {
      query: searchMovieValue,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data.results;
};
