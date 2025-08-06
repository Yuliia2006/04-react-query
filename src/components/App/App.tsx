import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import MovieModal from '../MovieModal/MovieModal';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import type { Movie } from '../../types/movie';
import { useMovies } from '../../hooks/useMovies';
import ReactPaginate from 'react-paginate';
import styles from './App.module.css';


export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data,
    isLoading,
    isError,
    isFetched, } = useMovies (searchQuery, currentPage);

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      toast.error('Please enter a search query');
      return;
    }
    setSearchQuery(query);
    setCurrentPage(1);
    setSelectedMovie(null);
  };
  
   const handlePageChange = ({ selected }: { selected: number }) => {
    setCurrentPage(selected + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;

  if (isFetched && movies.length === 0 && !isLoading && !isError) {
    toast('No movies found for your request.');
  }

   return (
    <>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader/>}
      {isError && <ErrorMessage />}
       {movies.length > 0 && !isLoading && !isError && (
         <>
        <MovieGrid movies={movies} onSelect={setSelectedMovie} />
        <ReactPaginate
	pageCount={totalPages}
	pageRangeDisplayed={5}
	marginPagesDisplayed={1}
	onPageChange={handlePageChange}
	forcePage={currentPage - 1}
	containerClassName={styles.pagination}
	activeClassName={styles.active}
	nextLabel="→"
	previousLabel="←"
/>
        </>
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
      </>
     );
}