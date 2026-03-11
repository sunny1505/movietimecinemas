import { Link } from "react-router-dom";
import movies from "../data/movies";

export default function Movies() {

  return (
    <div className="bg-black min-h-screen p-10 text-white">

      <h1 className="text-3xl mb-8">Movies</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {movies.map((movie) => (

          <div
            key={movie.id}
            className="bg-gray-200 text-black p-6 rounded-lg"
          >

            <h2 className="text-xl font-bold mb-4">
              {movie.title}
            </h2>

            <Link
              to={`/movie/${movie.id}`}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              View Details
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}
