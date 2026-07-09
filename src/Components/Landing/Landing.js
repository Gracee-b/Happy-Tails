import React from "react";

export default function Landing() {
  return (
    <section
      className="relative bg-cover bg-center h-[90vh] flex items-center"
      style={{
       backgroundImage:
"linear-gradient(rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url('/Images/homedog.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-10 w-full">
        <div className="max-w-xl text-white">

          <p className="uppercase tracking-widest text-blue-300 font-semibold mb-3">
            Find Your Forever Friend
          </p>

          <h1 className="text-6xl font-extrabold leading-tight">
            Adopt a Pet,
            <br />
            Change a Life.
          </h1>

          <p className="mt-6 text-xl text-gray-200">
            Thousands of loving dogs, cats and other pets are waiting
            for a caring home. Start your adoption journey today.
          </p>

          <div className="mt-10 flex gap-5">

            <a
              href="/pets"
              className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-full font-semibold transition duration-300"
            >
              Browse Pets
            </a>

            <a
              href="/pet/list"
              className="border-2 border-white hover:bg-white hover:text-slate-900 px-7 py-4 rounded-full font-semibold transition duration-300"
            >
              Upload a Pet
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}