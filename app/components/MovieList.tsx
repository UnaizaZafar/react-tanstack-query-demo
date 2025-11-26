'use client'
import { useSelector } from "react-redux";
import { RootState } from "@/app/redux/store";
export default function MovieList() {
  const movies = useSelector((state: RootState) => state.movies.movies);
  console.log("movies", movies)
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl">MovieList</h1>
      {movies.map((item,index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}
