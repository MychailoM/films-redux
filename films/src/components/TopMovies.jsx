import { useSelector } from "react-redux";
import {selectTopMovies} from "../redux/movies/moviesSelectors";

export const TopMovies = () => {
    const movies = useSelector(selectTopMovies);
    if(movies.length === 0){return <h2>Films not found!</h2>}
    return(
        <div>
        <h2>Top 5 movies</h2>
        <ol>
            {movies.map(movie => (
                <li key={movie.id}>
                    <h2>{movie.title}</h2>
                    <p>{movie.genre}</p>
                    <p>{movie.rating}</p>
                    <p>{movie.year}</p>
                </li>
            ))}
        </ol>
        </div>
    )
}
