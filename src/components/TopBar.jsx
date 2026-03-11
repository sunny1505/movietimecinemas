import { useState } from "react";

export default function TopBar() {
  const cities = [
    "Amritsar",
    "Bellary",
    "Bengaluru",
    "Davanagere",
    "Delhi-NCR",
    "Haridwar",
    "Hyderabad",
    "Jammu",
    "Kanpur",
    "Karnal",
    "Moradabad",
    "Rudrapur",
  ];

  const movies = [
    "Pushpa 2",
    "Animal",
    "Jawan",
    "Dunki",
    "KGF",
    "Pathaan",
  ];

  const [selectedCity, setSelectedCity] = useState("Delhi-NCR");
  const [search, setSearch] = useState("");

  const results = [...cities, ...movies].filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full bg-[#d8e9f7] text-black">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2 gap-4">

        {/* City dropdown */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-transparent border-none font-medium outline-none cursor-pointer text-black"
        >
          {cities.map((city, i) => (
            <option key={i}>{city}</option>
          ))}
        </select>

        {/* Search */}
        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search movies or cities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-blue-400 rounded-md px-3 py-1 outline-none focus:ring-2 focus:ring-blue-400 text-black"
          />

          {/* dropdown results */}
          {search && (
            <div className="absolute bg-white shadow-lg w-full mt-1 rounded-md max-h-48 overflow-y-auto z-50 text-black">
              {results.length > 0 ? (
                results.map((item, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setSearch(item)}
                  >
                    {item}
                  </div>
                ))
              ) : (
                <div className="px-3 py-2 text-gray-500">No result</div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
