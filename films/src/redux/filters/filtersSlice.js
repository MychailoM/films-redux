import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    genre: 'all',
    minRating: 1,
    onlyFavorites: false,
}

const filtersSlice = createSlice({initialState, name: 'filters', reducers: {
    setGenre(state, action){
        state.genre = action.payload;
    },
    setMinRating(state, action){
        state.minRating = action.payload;
    },
    toggleOnlyFavorites(state){
        state.onlyFavorites = !state.onlyFavorites;
    },
}})

export const {setGenre, setMinRating, toggleOnlyFavorites} = filtersSlice.actions;
export default filtersSlice.reducer;