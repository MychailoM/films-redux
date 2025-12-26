import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    {
      id: 1,
      title: "Inception",
      genre: "sci-fi",
      rating: 9,
      year: 2010,
      isFavorite: true,
    },
    {
      id: 2,
      title: "The Dark Knight",
      genre: "action",
      rating: 10,
      year: 2008,
      isFavorite: true,
    },
    {
      id: 3,
      title: "Forrest Gump",
      genre: "drama",
      rating: 9,
      year: 1994,
      isFavorite: false,
    },
    {
      id: 4,
      title: "The Hangover",
      genre: "comedy",
      rating: 7,
      year: 2009,
      isFavorite: false,
    },
    {
      id: 5,
      title: "Interstellar",
      genre: "sci-fi",
      rating: 9,
      year: 2014,
      isFavorite: true,
    },
  ],
};

const moviesSlice = createSlice({ initialState, name: "movies", reducers: {} });

export default moviesSlice.reducer; //можлива помилка через те що зверху reducers  а тут reducer
