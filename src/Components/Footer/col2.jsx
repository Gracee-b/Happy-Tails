import React from "react";

function Col2() {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6 border-l-4 border-blue-500 pl-3">
        Contact
      </h2>

      <div className="space-y-4 text-gray-300">

        <div className="flex items-start gap-3">
          <i className="fas fa-map-marker-alt mt-1 text-blue-400"></i>
          <p>
            65 Road Brooklyn Street,
            <br />
            New York, USA
          </p>
        </div>

        <div className="flex items-center gap-3">
          <i className="fas fa-phone text-blue-400"></i>
          <p>+1 234 567 890</p>
        </div>

        <div className="flex items-center gap-3">
          <i className="fas fa-envelope text-blue-400"></i>
          <p>support@happytails.com</p>
        </div>

      </div>
    </div>
  );
}

export default Col2;