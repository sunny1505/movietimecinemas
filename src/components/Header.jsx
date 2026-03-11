import { useState } from "react";
import { Link } from "react-router-dom";
import movies from "../data/movies";
import LoginModal from "./LoginModal";

export default function Header() {

  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState("Bellary");
  const [search, setSearch] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);

  const cities = [
    "Amritsar",
    "Bellary",
    "Bengaluru",
    "Delhi",
    "Hyderabad",
    "Jammu",
    "Kanpur",
    "Karnal",
    "Moradabad",
    "Rudrapur"
  ];

  // combine movie + city search
  const results = [
    ...movies.map((m) => ({ type: "movie", name: m.title })),
    ...cities.map((c) => ({ type: "city", name: c }))
  ].filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <header className="w-full relative z-50">

      {/* Top Bar */}
      <div className="bg-[#cbd9e6] px-6 py-2 flex justify-between items-center">

        {/* City Dropdown */}
        <div className="relative">

          <button
            onClick={() => setCityOpen(!cityOpen)}
            className="flex items-center gap-2 text-black font-medium"
          >
            📍 {city} ▼
          </button>

          {cityOpen && (

            <div className="absolute bg-white shadow mt-2 w-40 max-h-40 overflow-y-auto rounded">

              {cities.map((c) => (

                <div
                  key={c}
                  onClick={() => {
                    setCity(c);
                    setCityOpen(false);
                  }}
                  className="p-2 text-black hover:text-red-500 cursor-pointer"
                >
                  {c}
                </div>

              ))}

            </div>

          )}

        </div>


        {/* Search */}
        <div className="relative w-64">

          <div className="flex items-center border rounded overflow-hidden bg-white">

            <input
              type="text"
              placeholder="Search movie or city"
              className="px-3 py-1 outline-none text-black w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="px-3 border-l">
              🔍
            </button>

          </div>

          {search.length >= 1 && (

            <div className="absolute bg-white shadow w-full mt-1 rounded max-h-40 overflow-y-auto">

              {results.map((item, index) => (

                <div
                  key={index}
                  className="p-2 hover:text-red-500 cursor-pointer text-black"
                >
                  {item.name}
                </div>

              ))}

            </div>

          )}

        </div>

      </div>


      {/* Main Navbar */}
      <div className="bg-white border-b">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Logo */}
          <Link to="/">
            <div className="text-3xl font-bold text-blue-700 cursor-pointer">
              MOVIE<span className="text-red-500">TIME</span>
            </div>
          </Link>


          {/* Menu */}
          <nav className="flex gap-8 text-gray-700 font-medium">

            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>

            <Link to="/movie-card" className="hover:text-blue-600">
              Movie Card
            </Link>

            <Link to="/cinema" className="hover:text-blue-600">
              Cinemas
            </Link>

            <Link to="/offers" className="hover:text-blue-600">
              Offers
            </Link>

          </nav>


          {/* Login Button */}
          <button
            onClick={() => setLoginOpen(true)}
            className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
          >
            Login
          </button>

        </div>

      </div>

      {loginOpen && <LoginModal close={() => setLoginOpen(false)} />}

    </header>

  );
}
