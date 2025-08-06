import axios from 'axios';
import type { Movie } from '../types/movie';

const API_KEY  = import.meta.env.VITE_API_KEY;
const API_URL = 'https://api.themoviedb.org/3/search/movie';

export interface MoviesResponse {
  results: Movie[];
   total_pages: number;
}

export async function searchMovies(query: string, page: number = 1): Promise<MoviesResponse> {
  const response = await axios.get<MoviesResponse>(API_URL, {
    params: {
      api_key: API_KEY,
      query,
      page,
    },
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });

  return {
    results: response.data.results,
    total_pages: response.data.total_pages,
  };
}