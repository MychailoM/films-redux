import { createSelector } from "@reduxjs/toolkit";
import {
  selectGenreFilter,
  selectMinRating,
  selectOnlyFavorites,
} from "../filters/filtersSelectors";

export const selectMovies = state => state.movies.items;

export const selectFilteredMovies = createSelector(
  [selectMovies, selectGenreFilter, selectMinRating, selectOnlyFavorites],
  (movies, genre, minRating, onlyFavorites) => {
    return movies.filter((movie) => {
      const genreMatch = genre === "all" || movie.genre === genre;
      const ratingMatch = movie.rating >= minRating;
      const favoriteMatch = !onlyFavorites || movie.isFavorite;
      return genreMatch && ratingMatch && favoriteMatch;
    });
  }
);

export const selectMoviesStat = createSelector(
  [selectMovies],
  (movies) => {
    const stats = movies.reduce(
      (acc, movie) => {
        acc.total += 1;
        acc.ratingSum += movie.rating;
        if (movie.isFavorite) acc.favorites += 1;
        acc.byGenre[movie.genre] = (acc.byGenre[movie.genre] || 0) + 1;
        return acc;
      },
      {
        total: 0,
        favorites: 0,
        movieRating: 0,
        byGenre: {},
      }
    );
    return {
      total: stats.total,
      favorites: stats.favorites,
      movieRating: stats.total ? (stats.ratingSum / stats.total).toFixed(1) : 0,
      byGenre: stats.byGenre,
    };
  }

);

export const selectTopMovies = createSelector(
  [selectFilteredMovies],
  movies => [...movies].sort((a, b) => b.rating - a.rating).slice(0, 5)  
);
