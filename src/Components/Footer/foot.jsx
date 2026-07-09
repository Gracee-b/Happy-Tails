import React from "react";

import Col1 from "./col1";
import Col2 from "./col2";
import Col3 from "./col3";

function Footer() {
  return (
    <>
      <footer
        id="contact"
        className="bg-slate-950 text-white mt-20"
      >
        <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          <Col1 />
          <Col2 />
          <Col3 />

        </div>

        <div className="border-t border-slate-700 py-6">
          <p className="text-center text-gray-400 text-sm">
            © 2026 Happy Tails. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;