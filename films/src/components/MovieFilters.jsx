import {
  setGenre,
  setMinRating,
  toggleOnlyFavorites,
} from "../redux/filters/filtersSlice";
import { useDispatch } from "react-redux";

export const MovieFilters = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <label>
        Genre:
        <select onChange={(e) => dispatch(setGenre(e.target.value))}>
          <option value="all">All</option>
          <option value="drama">Drama</option>
          <option value="comedy">Comedy</option>
          <option value="action">Action</option>
          <option value="sci-fi">Sci-fi</option>
        </select>
      </label>
      <label>
        Min rating:
        <input
          type="number"
          min="1"
          max="10"
          defaultValue="1"
          onChange={(e) => dispatch(setMinRating(Number(e.target.value)))}
        />
      </label>
      <label>
        <input type="checkbox" onChange={() => dispatch(toggleOnlyFavorites())}/>
        only favorites
      </label>
    </div>
  );
};
