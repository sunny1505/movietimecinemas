import { useState } from "react";
import movies from "../data/movies";

export default function SearchBar() {

  const [query, setQuery] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  return (

    <div className="relative">

      <input
        type="text"
        placeholder="Search movie..."
        className="border px-3 py-1 w-56"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query.length >= 2 && (
        <div className="absolute bg-white text-black shadow w-full">

          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className="p-2 border-b hover:bg-gray-100 cursor-pointer"
            >
              {movie.title}
            </div>
          ))}

        </div>
      )}

    </div>

  );
}
