import { useQuery } from "@tanstack/react-query";
import { searchMovies } from '../services/movieService';
import type { MoviesResponse } from '../services/movieService';

export function useMovies(query: string, page: number) {
    return useQuery<MoviesResponse, Error>({
        queryKey: ['movies', query, page],
        queryFn: () => searchMovies(query, page),
        enabled: !!query,
        retry: false, 
    });
}