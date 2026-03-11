import { useParams } from "react-router-dom";
import { useState } from "react";
import offers from "../data/offers";

export default function OfferDetails() {

  const { id } = useParams();
  const offer = offers.find((o) => o.id === parseInt(id));

  const [tab, setTab] = useState("details");

  if (!offer) {
    return <div className="text-center py-20">Offer Not Found</div>;
  }

  return (
    <div className="bg-white min-h-screen">

      {/* Banner Image */}
      <div className="w-full">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-[420px] object-cover"
        />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto p-6">

        {/* Tabs */}
        <div className="flex border-b mb-6">

          <button
            onClick={() => setTab("details")}
            className={`px-6 py-2 font-semibold ${
              tab === "details"
                ? "border-b-2 border-red-500 text-red-500"
                : "text-gray-500"
            }`}
          >
            Details
          </button>

          <button
            onClick={() => setTab("terms")}
            className={`px-6 py-2 font-semibold ${
              tab === "terms"
                ? "border-b-2 border-red-500 text-red-500"
                : "text-gray-500"
            }`}
          >
            Terms & Conditions
          </button>

        </div>

        {/* DETAILS TAB */}
        {tab === "details" && (
          <div className="space-y-4 text-gray-700">

            <div>
              <h3 className="font-bold text-lg">VALID ON</h3>
              <p>Website & Mobile App</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">VALID TILL</h3>
              <p>Thu Dec 31 2026</p>
            </div>

          </div>
        )}

        {/* TERMS TAB */}
        {tab === "terms" && (
          <div className="space-y-4 text-gray-700">

            <h3 className="font-bold text-lg">
              Terms and Conditions
            </h3>

            <p>
              For First Time MT APP & Website Users
            </p>

            <p>
              Use Code <span className="font-bold">APP100</span>
            </p>

          </div>
        )}

      </div>

    </div>
  );
}
