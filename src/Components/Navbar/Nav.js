import React from "react";
import { useFirebase } from "../../context/Firebase";

function Nav() {
  const firebase = useFirebase();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="/"
          className="text-3xl font-extrabold text-blue-600 tracking-wide"
        >
          Happy🐾Tails
        </a>

        {/* Menu */}
        <div className="flex items-center space-x-8 text-gray-700 font-semibold">

          <a
            href="/"
            className="hover:text-blue-600 transition duration-300"
          >
            Home
          </a>

          <a
            href="/pets"
            className="hover:text-blue-600 transition duration-300"
          >
            Adopt
          </a>

          <a
            href="/pet/list"
            className="hover:text-blue-600 transition duration-300"
          >
            Upload
          </a>

          <a
            href="/pet/orders"
            className="hover:text-blue-600 transition duration-300"
          >
            Requests
          </a>

          <button
            onClick={() => firebase.logOut()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Nav;

