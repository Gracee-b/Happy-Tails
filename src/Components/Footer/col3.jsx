import React from "react";

function Col3() {
  return (
    <div className="pl-8 text-left">
      <h1 className="text-white font-bold text-3xl mb-6 border-l-4 border-blue-500 pl-4">
        Follow Happy Tails
      </h1>

      <p className="text-gray-300 mb-8 leading-8">
        Join our community to discover inspiring adoption stories,
        pet care tips, rescue updates, and help more pets find
        their forever homes.
      </p>

      <div className="flex space-x-6 text-white text-2xl">
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-pink-500 transition"
        >
          <i className="fab fa-instagram"></i>
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
        >
          <i className="fab fa-linkedin-in"></i>
        </a>

        <a
          href="https://youtube.com/"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-red-600 transition"
        >
          <i className="fab fa-youtube"></i>
        </a>

        <a
          href="https://facebook.com/"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center hover:bg-blue-700 transition"
        >
          <i className="fab fa-facebook-f"></i>
        </a>
      </div>
    </div>
  );
}

export default Col3;