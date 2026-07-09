import React from "react";

function Col1() {
  return (
    <div className="flex flex-col items-center md:items-start text-white">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
        Happy<span className="text-yellow-400"><i className="fas fa-paw mx-1"></i></span>Tails
      </h1>

      <p className="mt-4 text-gray-300 text-sm md:text-base max-w-xs leading-6">
        Helping loving families connect with pets looking for a forever home.
      </p>
    </div>
  );
}

export default Col1;