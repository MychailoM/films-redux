import { useSelector } from "react-redux";
import {selectFilteredMovies} from '../redux/movies/moviesSelectors';
import {MovieItem} from "./MovieItem";

export const MovieList = () => {
    const movies = useSelector(selectFilteredMovies());

    return(
        <ul>
            {movies.map(movie => (
                <MovieItem key={movie.id} movie={movie}/>
            ))}
        </ul>
    )
}

