import { createSelector } from "@reduxjs/toolkit";
import { selectGenreFilter, selectMinRating, selectOnlyFavorites } from "../filters/filtersSelectors";

export const selectMovies = state => state.movies.items;

export const selectFilteredMovies = createSelector(
    [selectMovies, selectGenreFilter, selectMinRating, selectOnlyFavorites], 
    (movies, genre, minRating, onlyFavorites) => {
        return movies.filter(movie => {
            const genreMatch = genre === 'all' || movie.genre === genre;
            const ratingMatch = movie.rating >= minRating;
            const favoriteMatch = !onlyFavorites || movie.isFavorite;
            return genreMatch && ratingMatch && favoriteMatch;
        })
    }
);

export const selectMoviesStat = createSelector(
    [selectMovies], movies => {
        let ratingSum = 0;
        const stats = {
            total: movies.length,
            favorites: 0,
            movieRating: 0,
            byGenre: {},
        };

        movies.fotEach(movie => {
            ratingSum += movie.rating;
            if (movie.isFavorite) {
                stats.favorites++;
                stats.byGenre[movie.genre] = (stats.byGenre[movie.genre] || 0) +1;
            }
        });

        stats.movieRating = movies.length ? (ratingSum / movies.length).toFixed(1) : 0;

        return stats;
    }
)

export const selectTopMovies = createSelector(
    [selectFilteredMovies], movies => {
        return [...movies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5)
    }
)