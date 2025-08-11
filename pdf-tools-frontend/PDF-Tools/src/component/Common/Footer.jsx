import React from "react";
import logo from "../../../public/assests/Logo 1.png"; // adjust path as per your structure

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-4 px-6 flex justify-between items-center mt-auto">
      
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
      </div>

      {/* Center: Text */}
      <div className="text-sm text-center">
        2025 | All rights reserved © Cyvanta Tech Quantum Pvt. Ltd.
      </div>

      {/* Right: Read About Us */}
      <div>
        <a href="/about" className="hover:text-gray-400 text-sm underline">
          Read About us
        </a>
      </div>
    </footer>
  );
};

export default Footer;
