import { useSelector } from "react-redux";
import { selectMoviesStat } from "../redux/movies/moviesSelectors";

export const MovieStats = () => {
  const stats = useSelector(selectMoviesStat);
  return(
    <div>
        <h2>Statistics</h2>
        <p>total movies: {stats.total}</p>
        <p>favorites: {stats.favorites}</p>
        <p>average rating: {stats.movieRating}</p>
        <p>by genre: 
            {Object.entries(stats.byGenre).map(([genre, count]) => (
                <span key={genre}>{genre}: {count}</span>
            ))}
        </p>
    </div>
  )
};
