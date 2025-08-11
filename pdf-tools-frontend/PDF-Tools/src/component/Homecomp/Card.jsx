import React from 'react';
import { useNavigate } from 'react-router-dom';

import img1 from "/assests/merge-cells-svgrepo-com 1.png";
import img2 from "/assests/password-svgrepo-com 1.png";
import img3 from "/assests/organize-svgrepo-com 1.png";
import img4 from "/assests/convertshape-svgrepo-com 1.png";
import img5 from "/assests/split-cells-svgrepo-com 1.png";
import img6 from "/assests/edit-svgrepo-com 1.png";

// ✅ Updated array with description text
const cardData = [
  { img: img1, text: "Merge PDF", desc: "Combine multiple PDF files into one seamless document with ease.", route: "/merge" },
  { img: img5, text: "Split PDF", desc: "Extract specific pages or split a PDF into multiple parts instantly.", route: "/splitPage" },
  { img: img3, text: "Re-Organize", desc: "Reorder or delete pages to organize your PDF the way you want.", route: "/ReOrganizeUploadPage" },
  { img: img4, text: "Convert PDF", desc: "Convert PDF to and from formats like word,Excel, JPG and more.", route: "/convert" },
  { img: img2, text: "Lock/Unlock", desc: " Add Password security to your PDF or remove restrictions effortlessly.", route: "/lockandunlock" },
  { img: img6, text: "Edit Your PDF", desc: "Make quick edits to text,images and layout directly in your PDF.", route: "/comingsoon" }
];

const Card = () => {
  const navigate = useNavigate();

  const handleClick = (route) => {
    navigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10 space-y-10 bg-secondary">
      {/* First Row: 3 Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {cardData.slice(0, 3).map((card, index) => (
          <div
            key={index}
            onClick={() => handleClick(card.route)}
            className="cursor-pointer relative p-6 rounded-2xl bg-card shadow-lg hover:shadow-2xl transition duration-300 flex flex-col  justify-start w-60 h-72"
          >
            <img
              src={card.img}
              alt={`Logo ${index + 1}`}
              className="w-18 h-18 object-contain mb-3 flex justify-start"
            />
            <p className="text-center text-lg font-semibold text-white">{card.text}</p>
            <p className="text-center text-sm text-white mt-2">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Second Row: 3 Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {cardData.slice(3).map((card, index) => (
          <div
            key={index + 3}
            onClick={() => handleClick(card.route)}
            className="cursor-pointer relative p-6 rounded-2xl bg-card shadow-lg hover:shadow-2xl transition duration-300 flex flex-col  justify-start w-60 h-72"
          >
            <img
              src={card.img}
              alt={`Logo ${index + 4}`}
              className="w-18 h-18 object-contain mb-3"
            />
            <p className="text-center text-lg font-semibold text-white">{card.text}</p>
            <p className="text-center text-sm text-white mt-2">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
