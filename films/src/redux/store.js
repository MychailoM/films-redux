import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "./movies/moviesSlice";
import filtersReducer from "./filters/filtersSlice";

export const store = configureStore({
  reducer: { movies: moviesReducer, filters: filtersReducer },

  
});
