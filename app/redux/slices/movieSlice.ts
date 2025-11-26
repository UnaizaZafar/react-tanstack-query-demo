import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface Movie {
  id: number;
  title: string;
}
interface MovieState {
  movies: string[];
}
const initialState: MovieState = {
  movies: [
    // { id: 1, title: "Interstellar" },
    // { id: 2, title: "Harry Potter" },
  ],
};
const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addMovie: (state, action: PayloadAction<string>) => {
        // const newMovie = {
        //   id: state.movies(state.movies.length - 1) + 1,
        //   title: action.payload,
        // };
      state.movies.push(action.payload);
    },
    removeMovie: (state, action) => {

    },
  },
});
export const { addMovie, removeMovie } = movieSlice.actions;
export default movieSlice.reducer;
