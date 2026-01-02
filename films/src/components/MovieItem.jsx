export const MovieItem = ({ movie }) => {
  return (
    <li>
      <h2>{movie.title}</h2>
      <p>{movie.genre}</p>
      <p>{movie.rating}</p>
      <p>{movie.year}</p>
      {movie.isFavorite && "✔"}
    </li>
  );
};

