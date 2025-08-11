import React from 'react';
import CustomButton from '../component/Common/CustomButton';

const SplitInterface = () => {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      
      {/* Left Section */}
      <div className="w-full md:w-1/2 bg-secondary flex items-center justify-center p-4 md:p-10 relative">
        <div className="absolute top-0 right-0 w-[4px] h-full bg-black shadow-2xl opacity-30 z-10 hidden md:block"></div>

        <div className="w-full flex flex-col items-center">
          {/* Range 1 */}
          <div className="mb-6 w-full max-w-xs">
            <h2 className="text-lg font-semibold mb-2 text-center md:text-left">Range 1</h2>
            <div className="border-2 border-dashed border-black-600 p-4 grid grid-cols-3 w-full h-[200px] bg-secondary gap-2">
              <div className="bg-[#D9D9D9] flex items-center justify-center">
                <div className="text-sm text-gray-600 text-center p-2">
                  Here will be the pdf's 1st page of that range
                </div>
              </div>
              <div className="flex flex-row items-center justify-center text-black font-bold text-lg">
                <span>•</span>
                <span>•</span>
                <span>•</span>
              </div>
              <div className="bg-[#D9D9D9] flex items-center justify-center">
                <div className="text-sm text-gray-600 text-center p-2">
                  Here will be the pdf's last page of that range
                </div>
              </div>
            </div>
          </div>

          {/* Range 2 */}
          <div className="w-full max-w-xs">
            <h2 className="text-lg font-semibold mb-2 text-center md:text-left">Range 2</h2>
            <div className="border-2 border-dashed border-black-600 p-4 grid grid-cols-3 w-full h-[200px] bg-secondary gap-2">
              <div className="bg-[#D9D9D9] flex items-center justify-center">
                <div className="text-sm text-gray-600 text-center p-2">
                  Here will be the pdf's 1st page of that range
                </div>
              </div>
              <div className="flex flex-row items-center justify-center text-black font-bold text-lg">
                <span>•</span>
                <span>•</span>
                <span>•</span>
              </div>
              <div className="bg-[#D9D9D9] flex items-center justify-center">
                <div className="text-sm text-gray-600 text-center p-2">
                  Here will be the pdf's last page of that range
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center p-4 md:p-6 shadow-right">
        <div className="w-full max-w-xs">
          <div className="flex flex-col sm:flex-row justify-between mb-4 gap-2">
            <button className="bg-blue-500 text-white w-full sm:w-auto px-8 py-2 rounded-4xl hover:bg-blue-600">Split</button>
            <button className="bg-transparent border border-gray-400 text-gray-700 w-full sm:w-auto px-8 py-2 rounded-4xl hover:bg-gray-200">Merge</button>
          </div>

          <h1 className="text-center text-2xl p-4 font-serif font-bold">Split</h1>
          <h2 className="text-md font-semibold mb-2">Ranges</h2>

          <div className="max-h-[180px] mb-4 p-2 border border-gray-200 rounded overflow-y-auto">
            <div className="mb-2 relative">
              <label className="block text-sm mb-1">Range 1</label>
              <button
                className="absolute top-0 right-0 text-gray-600 hover:text-black text-lg font-bold px-2"
                onClick={() => alert('Remove Range 1')}
              >
                ×
              </button>
              <div className="flex gap-2 mt-2">
                <input type="number" className="border px-2 py-1 w-1/2 rounded" placeholder="From Page" />
                <input type="number" className="border px-2 py-1 w-1/2 rounded" placeholder="To Page" />
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm mb-1">Range 2</label>
              <button
                className="absolute top-0 right-0 text-gray-600 hover:text-black text-lg font-bold px-2"
                onClick={() => alert('Remove Range 2')}
              >
                ×
              </button>
              <div className="flex gap-2 mt-2">
                <input type="number" className="border px-2 py-1 w-1/2 rounded" placeholder="From Page" />
                <input type="number" className="border px-2 py-1 w-1/2 rounded" placeholder="To Page" />
              </div>
            </div>
          </div>

          <button className="bg-transparent border border-blue-400 text-blue-400 w-full h-10 py-2 mt-6 rounded hover:bg-gray-100 mb-4">
            Add Range
          </button>
        </div>

        {/* Centered Download Button */}
        <div className="w-full flex justify-center mt-6">
          <CustomButton 
            label="Download"
            onClick={() => console.log('Download clicked')}
            className="shadow-lg rounded-lg hover:shadow-xl transition"
          />
        </div>
      </div>
    </div>
  );
};

export default SplitInterface;
