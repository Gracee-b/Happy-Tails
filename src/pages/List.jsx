import React, { useState } from "react";
import { useFirebase } from "../context/Firebase";
import { useNavigate } from "react-router-dom";

const ListingPage = () => {
  const navigate = useNavigate();
  const firebase = useFirebase();

  const [name, setName] = useState("");
  const [animal, setAnimal] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [address, setAddress] = useState("");
  const [photo, setPhoto] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await firebase.handleCreateNewListing(
      name,
      animal,
      address,
      city,
      state,
      zip,
      photo
    );

    alert("Pet details uploaded successfully!");
    navigate("/");
  };

  if (!firebase.isLoggedIn)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-xl rounded-xl p-8 w-96 text-center">
          <div className="text-red-600 text-5xl mb-4">
            <i className="fas fa-exclamation-circle"></i>
          </div>

          <h2 className="text-2xl font-bold text-red-600">
            Login Required
          </h2>

          <p className="text-gray-600 mt-3">
            You must login before uploading pet details.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Go to Login
          </button>
        </div>
      </div>
    );

  return (
    <div className="bg-slate-50 py-16">

      {/* Heading */}

      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-800">
          🐾 Upload Pet Details
        </h1>

        <p className="text-gray-500 text-lg mt-4">
          Help a rescued pet find a safe and loving forever home.
        </p>
      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-10"
      >

        {/* Pet Name */}

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Pet Name
          </label>

          <input
            type="text"
            placeholder="Tommy"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Animal */}

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Animal
          </label>

          <select
            value={animal}
            onChange={(e) => setAnimal(e.target.value)}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          >
            <option value="">Select Animal</option>
            <option>Dog</option>
            <option>Cat</option>
            <option>Rabbit</option>
            <option>Bird</option>
            <option>Other</option>
          </select>
        </div>

        {/* Address */}

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Address
          </label>

          <input
            type="text"
            placeholder="Street Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* City + State */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block font-semibold mb-2">
              City
            </label>

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              State
            </label>

            <input
              type="text"
              placeholder="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

        </div>

        {/* Zip */}

        <div className="mt-6">
          <label className="block font-semibold mb-2">
            Zip Code
          </label>

          <input
            type="text"
            placeholder="560001"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Photo */}

        <div className="mt-6">
          <label className="block font-semibold mb-2">
            Upload Photo
          </label>

          <input
            type="file"
            onChange={(e) => setPhoto(e.target.files[0])}
            className="w-full border rounded-xl p-3 bg-gray-50"
            required
          />
        </div>

        {/* Button */}

        <div className="text-center mt-10">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition duration-300 text-white font-semibold px-10 py-3 rounded-full shadow-lg"
          >
            🐾 Upload Pet
          </button>
        </div>

      </form>

    </div>
  );
};

export default ListingPage;