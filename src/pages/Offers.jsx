import { Link } from "react-router-dom";
import offers from "../data/offers";

export default function Offers() {
  return (
    <div className="bg-gray-100 min-h-screen py-10">

      <h1 className="text-center text-2xl font-bold mb-8 text-3*1 text-black mb-10">Offers</h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {offers.map((offer) => (
          <div key={offer.id} className="bg-white rounded shadow">

            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-[320px] object-cover rounded-t"
            />

            <div className="p-4">

              <h2 className="font-semibold mb-2">
                {offer.title}
              </h2>

              <p className="text-sm text-gray-500 mb-3">
                Valid till: {offer.valid}
              </p>

              <Link
                to={`/offer/${offer.id}`}
                className="bg-red-500 text-white px-4 py-1 rounded text-sm"
              >
                Details
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
