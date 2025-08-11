import React, { useState }from 'react';
import logo from '../../../public/assests/Logo 1.png'; // Adjusted path for image
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-primary sticky top-0 z-50 p-4">
      <div className="flex items-center justify-between">
        <img 
          src={logo} 
          alt="Logo" 
          className="h-13 w-auto cursor-pointer"
          onClick={() => navigate("/")}
        />

        <div className="md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <svg 
            className="w-6 h-6 text-black"
            fill="none"
            stroke="currentcolor"
            viewBox='0 0 24 24'
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </div>

        <div className="hidden md:flex space-x-20 text-black font-medium pl-20 mr-100">
          <div className="cursor-pointer hover:underline">
            <Link to="/MergeAndSplit"> Merge/Split PDF </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/ReOrganizeUploadPage"> Re-organize PDF </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/convert"> PDF Conversion </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/lockandunlock"> PDF Password </Link>
          </div>
        </div>
      </div>

      {/* ✅ Responsive Menu for Mobile */}
      {isOpen && (
        <div className="flex flex-col md:hidden mt-4 space-y-2 text-black font-medium">
          <div className="cursor-pointer hover:underline">
            <Link to="/MergeAndSplit"> Merge/Split PDF </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/ReOrganizeUploadPage"> Re-organize PDF </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/convert"> PDF Conversion </Link>
          </div>
          <div className="cursor-pointer hover:underline">
            <Link to="/lockandunlock"> PDF Password </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
