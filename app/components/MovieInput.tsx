"use client";
import { useState } from "react";
import { addMovie } from "../redux/slices/movieSlice";
import { useDispatch } from "react-redux";
export default function MovieInput() {
  const [newMovie, setNewMovie] = useState("");
  const dispatch = useDispatch();
  const handleAddMovie = () => {
    if (newMovie) {
      dispatch(addMovie(newMovie));
    }
  };
  return (
    <div className="flex gap-2">
      <input className="border border-neutral-300 p-1 rounded-xl" onChange={(e) => setNewMovie(e.target.value)} />
      <button onClick={handleAddMovie} className="bg-neutral-300 p-1">Add Movie</button>
    </div>
  );
}
