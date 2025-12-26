import {MovieFilters} from './components/MovieFilters';
import {MovieStats} from './components/MovieStats';
import {TopMovies} from './components/TopMovies';
import {MovieList} from './components/MovieList';

function App() {  
  return (
    <div className="App">
      <h1>Movies</h1>
      <MovieFilters />
      <MovieStats />
      <TopMovies />
      <MovieList />
    </div>
  );
}

export default App;
