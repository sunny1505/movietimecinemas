import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden cursor-pointer"
    >
      <img
        src={movie.image}
        alt={movie.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{movie.name}</h3>
      </div>
    </div>
  );
}
