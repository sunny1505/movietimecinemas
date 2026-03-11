import { useParams } from "react-router-dom";
import movies from "../data/movies";

export default function MovieDetails() {

  const { id } = useParams();

  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <h1 className="text-center text-white text-2xl mt-20">
        Invalid movie URL
      </h1>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 text-white">

      <h1 className="text-3xl font-bold mb-4">
        {movie.title}
      </h1>

      <img
        src={movie.image}
        alt={movie.title}
        className="w-full mb-6"
      />

      <p className="mb-6">
        {movie.description}
      </p>

      <h2 className="text-xl font-semibold mb-3">
        Show Timings
      </h2>

      <ul className="list-disc pl-6">
        <li>11:00 AM</li>
        <li>2:00 PM</li>
        <li>6:00 PM</li>
        <li>10:00 PM</li>
      </ul>

    </div>
  );
}
