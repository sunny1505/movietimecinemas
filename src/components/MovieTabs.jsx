import { useState } from "react";
import MovieCard from "./MovieCard";
const nowShowing = [
  {
    name: "Border 2",
    image: "/images/movies/border-1.jpeg",
    language: "Hindi",
    duration: "2h 45m",
    release: "Now Showing",
  },
  {
    name: "Romeo",
    image: "/images/movies/oromeo.png",
    language: "Hindi",
    duration: "2h 10m",
    release: "Now Showing",
  },
  {
    name: "War Zone",
    image: "/images/movies/border-5.jpeg",
    language: "Hindi",
    duration: "2h 20m",
    release: "Now Showing",
  },
];
const comingSoon = [
  {
    name: "Final Strike",
    image: "/images/movies/border-9.jpeg",
    language: "Hindi",
    duration: "2h 50m",
    release: "Coming Soon",
  },
  {
    name: "Last Mission",
    image: "/images/movies/border-7.jpeg",
    language: "Hindi",
    duration: "2h 30m",
    release: "Coming Soon",
  },
];
export default function MovieTabs() {
  const [tab, setTab] = useState("Now Showing");
  const movies = tab === "Now Showing" ? nowShowing : comingSoon;
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        {["Now Showing", "Coming Soon"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded font-semibold transition ${
              tab === t
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie, i) => (
          <MovieCard key={i} movie={movie} />
        ))}
      </div>
    </div>
  );
}