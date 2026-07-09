import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const navigate = useNavigate();
  const [zipval, setZipval] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/zip/" + zipval);
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-10">

          <h2 className="text-4xl font-bold text-slate-800">
            Find Your Perfect Companion
          </h2>

          <p className="text-gray-500 mt-3">
            Search pets near you using your ZIP code.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row gap-4"
        >
          <input
            value={zipval}
            onChange={(e) => setZipval(e.target.value)}
            type="text"
            placeholder="Enter ZIP Code"
            required
            className="flex-1 border rounded-xl px-5 py-4 text-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Search
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          <a
            href="/dogs"
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300"
          >
            <div className="text-5xl mb-4">🐶</div>

            <h3 className="text-2xl font-bold">
              Dogs
            </h3>

            <p className="text-gray-500 mt-2">
              Browse lovable dogs waiting for a home.
            </p>
          </a>

          <a
            href="/cats"
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300"
          >
            <div className="text-5xl mb-4">🐱</div>

            <h3 className="text-2xl font-bold">
              Cats
            </h3>

            <p className="text-gray-500 mt-2">
              Find playful and affectionate cats.
            </p>
          </a>

          <a
            href="/animals"
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300"
          >
            <div className="text-5xl mb-4">🐰</div>

            <h3 className="text-2xl font-bold">
              Other Pets
            </h3>

            <p className="text-gray-500 mt-2">
              Rabbits, birds and many more.
            </p>
          </a>

        </div>
      </div>
    </section>
  );
}