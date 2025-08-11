import React from "react";
import ArrowIcon from "/public/assests/Group 5.png";
import { FaTrash } from "react-icons/fa";
import CustomButton from "../component/Common/CustomButton";

function RightSection() {
  const organisedPDF = () => {
    console.log("Organised PDF clicked");
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen ">
      {/* Left Blue Section */}
     <div className="bg-blue-200 p-6 md:p-9 w-full md:w-1/2 flex flex-col gap-10 items-center shadow-[0_-4px_10px_rgba(2,3,4,5.1)] z-10">


        {/* Page 1 */}
        <div className="flex flex-col sm:flex-row items-center gap-4 relative">
          <div className="flex flex-col items-center  gap-2 sm:-ml-46 relative">
            <p className="font-semibold text-lg">Page 1</p>
            <FaTrash className="absolute top-9 -left-6 text-black-600 cursor-pointer z-10" title="Delete Page 1" />
            <div className="relative border-2 border-dashed border-black-600 p-4 w-40 min-h-[12rem] bg-secondary flex items-center justify-center">
              {/* 🗑️ Dustbin properly aligned inside box container */}
              

              <div className="bg-[#D9D9D9] w-40 h-45 flex items-center justify-center text-sm text-gray-600 p-2 text-center">
                Here will be the first page
              </div>
            </div>
          </div>

          {/* 🔺 Arrow: half red, half original */}
          <div className="relative w-10 h-10 sm:w-20 sm:h-20 mt-2 sm:mt-6">
            
            <div className="absolute w-1/2 h-full overflow-hidden left-55 top-0 ">
              <img
                src={ArrowIcon}
                alt="Half Red Arrow"
                className="w-150 h-full"
                style={{
                  filter:
                    "invert(19%) sepia(95%) saturate(4873%) hue-rotate(358deg) brightness(89%) contrast(119%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Page 2 */}
        <div className="flex flex-col sm:flex-row items-center gap-4 relative">
          <div className="flex flex-col items-center gap-2 sm:ml-4 relative">
            <p className="font-semibold text-lg">Page 2</p>
           <FaTrash className="absolute top-9 -left-6 text-black-600 cursor-pointer z-10" title="Delete Page 2" />
            <div className="relative border-2 border-dashed border-black-600 p-4 w-40 min-h-[12rem] bg-secondary flex items-center justify-center">
              {/* 🗑️ Dustbin inside box container */}
              

              <div className="bg-[#D9D9D9] w-40 h-45 flex items-center justify-center text-sm text-gray-600 p-2 text-center">
                Here will be the second page
              </div>
            </div>
          </div>

          {/* Full normal arrow */}
          <img
            src={ArrowIcon}
            alt="Arrow Icon"
            className="w-10 h-10 ml-50 sm:w-20 sm:h-20 mt-2 sm:mt-6"
          />
        </div>
      </div>

      {/* Right White Section */}
      <div className="w-full md:w-1/2 bg-white p-6 flex flex-col items-end justify-start gap-6 shadow-[0_-4px_10px_rgba(0,1,1,1.1)] z-10 ">

        <h1 className="text-6xl font-bold text-center  w-full">Re-organize</h1>

        <div className="w-full max-w-sm self-end mt-20">
          <h2 className="text-lg -ml-30 font-semibold text-black mb-2">File</h2>
          <div className="relative w-full h-10 -ml-30 bg-white border border-gray-400 rounded flex items-center justify-between px-4 text-sm font-medium shadow mb-2">
            PDF 1
            <button className="text-black hover:text-red-600 font-bold text-lg">
              ×
            </button>
          </div>
        </div>

        <CustomButton
          label="Organised PDF"
          onClick={organisedPDF}
          className=" mt-90 shadow-[0_9px_29px_rgba(2,2,2,0.25)] mr-0 md:mr-50 w-full sm:w-60 "
        />
      </div>
    </div>
  );
}

export default RightSection;
