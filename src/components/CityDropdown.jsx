import { useState } from "react";

const cities = [
  "Amritsar",
  "Bellary",
  "Bengaluru",
  "Delhi-NCR",
  "Hyderabad",
  "Jammu",
  "Kanpur",
  "Karnal"
];

export default function CityDropdown() {

  const [open, setOpen] = useState(false);
  const [city, setCity] = useState("Bellary");

  return (
    <div className="relative z-50">

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1"
      >
        📍 {city} ▼
      </button>

      {open && (
        <div className="absolute bg-white shadow-md mt-2 w-40">

          {cities.map((c) => (
            <div
              key={c}
              onClick={() => {
                setCity(c);
                setOpen(false);
              }}
              className="p-2 hover:bg-gray-100 cursor-pointer"
            >
              {c}
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
