import React, { useState } from "react";
import ArrowIcon from "/public/assests/Group 5.png";
import { FaTrash } from "react-icons/fa";
import CustomButton from "../component/Common/CustomButton";

function RightSection() {
  const [pdfFile, setPdfFile] = useState(null);
  const [pages, setPages] = useState([]); // Each page: { id, previewUrl, pageNumber }

  // Upload PDF and fetch pages from backend
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPdfFile(file);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/pdf/preview-pdf", {
        method: "POST",
        body: formData,
      });
      const data = await res.json(); // expected: { pages: [{id,previewUrl,pageNumber},...] }
      setPages(data.pages || []);
    } catch (err) {
      console.error("Error uploading PDF:", err);
    }
  };

  // Remove a page from preview
  const removePage = (id) => {
    setPages((prev) => prev.filter((p) => p.id !== id));
  };

  // Swap two pages by index when arrow is clicked
  const swapPages = (index1, index2) => {
    setPages((prev) => {
      const updated = [...prev];
      const temp = updated[index1];
      updated[index1] = updated[index2];
      updated[index2] = temp;
      return updated;
    });
  };

  // Reorganize PDF (send to backend)
  const organisedPDF = async () => {
    try {
      const formData = new FormData();
      formData.append("file", pdfFile);
      formData.append("order", JSON.stringify(pages.map((p) => p.pageNumber)));

      const res = await fetch("/api/pdf/reorganize-pdf", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to reorganize PDF");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Reorganized.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error reorganizing PDF:", err);
      alert("Failed to generate reorganized PDF");
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen ">
      {/* Left Blue Section */}
      <div className="bg-blue-200 p-6 md:p-9 w-full md:w-1/2 flex flex-col gap-10 items-center shadow-[0_-4px_10px_rgba(2,3,4,5.1)] z-10">
        {pages.length === 0 ? (
          <>
            {/* Page 1 Placeholder */}
            <div className="flex flex-col sm:flex-row items-center gap-4 relative">
              <div className="flex flex-col items-center gap-2 sm:-ml-46 relative">
                <p className="font-semibold text-lg">Page 1</p>
                <FaTrash className="absolute top-9 -left-6 text-black-600 cursor-pointer z-10" title="Delete Page 1" />
                <div 
                  className="relative border-2 border-dashed border-black-600 p-4 w-40 min-h-[12rem] bg-secondary flex items-center justify-center cursor-pointer"
                  onClick={() => document.getElementById("pdfUpload").click()}
                >
                  <div className="bg-[#D9D9D9] w-40 h-45 flex items-center justify-center text-sm text-gray-600 p-2 text-center">
                    Here will be the first page
                  </div>
                </div>
              </div>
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

            {/* Page 2 Placeholder */}
            <div className="flex flex-col sm:flex-row items-center gap-4 relative">
              <div className="flex flex-col items-center gap-2 sm:ml-4 relative">
                <p className="font-semibold text-lg">Page 2</p>
                <FaTrash className="absolute top-9 -left-6 text-black-600 cursor-pointer z-10" title="Delete Page 2" />
                <div className="relative border-2 border-dashed border-black-600 p-4 w-40 min-h-[12rem] bg-secondary flex items-center justify-center">
                  <div className="bg-[#D9D9D9] w-40 h-45 flex items-center justify-center text-sm text-gray-600 p-2 text-center">
                    Here will be the second page
                  </div>
                </div>
              </div>
              <img
                src={ArrowIcon}
                alt="Arrow Icon"
                className="w-10 h-10 ml-50 sm:w-20 sm:h-20 mt-2 sm:mt-6"
              />
            </div>
          </>
        ) : (
          // Render uploaded pages dynamically
          pages.map((p, index) => (
            <div key={p.id} className="flex flex-col sm:flex-row items-center gap-4 relative">
              <div className="flex flex-col items-center gap-2 relative">
                <p className="font-semibold text-lg">Page {p.pageNumber}</p>
                <FaTrash
                  className="absolute top-9 -left-6 text-black-600 cursor-pointer z-10"
                  title={`Delete Page ${p.pageNumber}`}
                  onClick={() => removePage(p.id)}
                />
                <div className="relative border-2 border-dashed border-black-600 p-4 w-40 min-h-[12rem] bg-secondary flex items-center justify-center">
                  <img src={p.previewUrl} alt={`Page ${p.pageNumber}`} className="w-full h-full object-cover"/>
                </div>
              </div>
              {index < pages.length - 1 && (
                <img
                  src={ArrowIcon}
                  alt="Arrow Icon"
                  className="w-10 h-10 ml-50 sm:w-20 sm:h-20 mt-2 sm:mt-6 cursor-pointer"
                  onClick={() => swapPages(index, index + 1)}
                  title="Swap with next page"
                />
              )}
            </div>
          ))
        )}
      </div>

      {/* Right White Section */}
      <div className="w-full md:w-1/2 bg-white p-6 flex flex-col items-end justify-start gap-6 shadow-[0_-4px_10px_rgba(0,1,1,1.1)] z-10 ">
        <h1 className="text-6xl font-bold text-center  w-full">Re-organize</h1>

        <div className="w-full max-w-sm self-end mt-20">
          <h2 className="text-lg -ml-30 font-semibold text-black mb-2">File</h2>

          {/* Clickable box to trigger upload */}
          <div
            className="relative w-full h-10 -ml-30 bg-white border border-gray-400 rounded flex items-center justify-between px-4 text-sm font-medium shadow mb-2 cursor-pointer"
            onClick={() => document.getElementById("pdfUpload").click()}
          >
            {pdfFile ? pdfFile.name : "PDF 1"}
            <button
              className="text-black hover:text-red-600 font-bold text-lg"
              onClick={(e) => {
                e.stopPropagation();
                setPdfFile(null);
                setPages([]);
              }}
            >
              ×
            </button>
          </div>

          {/* Hidden file input */}
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileUpload}
            className="hidden"
            id="pdfUpload"
          />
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
