
import React from "react";
import CustomButton from "../component/Common/CustomButton";

const Unlockinginterface = () => {
  return (
    <div className="sm:w-full  md:h-[580px]  bg-[#BBD7FF] flex items-center justify-center ">
      <div className="flex flex-col  md:flex-row justify-end w-full mx-auto h-full bg-white shadow-2xs overflow-hidden">
        
        {/* Left Column */}
        <div className="w-full md:w-[60%] h-1/2 md:h-full p-6 flex flex-col items-start justify-start gap-8 bg-[#BBD7FF] shadow-2xs">
          <h2 className="text-2xl font-bold text-black">PDF File </h2>

          {/* Upload Preview Box */}
          <div className="relative w-40 h-56 md:w-[40]  bg-[#BBD7FF] border-2 border-dashed border-black rounded flex items-center justify-center text-sm font-semibold text-black shadow-inner">
            <div className="w-full h-full rounded   p-4">
              <div className="flex items-center w-full h-full bg-gray-300 px-2">Here Will be File</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-[1px] bg-gray-300 shadow-md h-full"></div>

        {/* Right Column */}
        <div className="w-full md:w-[40%] h-1/2 md:h-full p-6 flex flex-col items-center gap-6 bg-gray-100">
          <h1 className="text-3xl font-bold text-black text-center">Lock PDF</h1>

          {/* Added File Section */}
          <div className="w-full max-w-sm">
            <h2 className="text-lg font-semibold text-black mb-4">Just press Download Button<span> You Will have a PDF with removed Password </span></h2>
           
          </div>

          {/* Download Button */}
          <CustomButton
            label="Download Unlock PDF"
            className=" shadow-2xl rounded-2xl hover:bg-gray-200 mt-70"
          />
        </div>
      </div>
    </div>
  );
};

export default Unlockinginterface;
