import React, { useRef, useState } from 'react';
import axios from "axios";
import CustomButton from "../component/Common/CustomButton";

const MergeInterface = () => {
  const [files, setFiles] = useState([null, null]); // Support multiple files
  const [loading, setLoading] = useState(false);
  const [mergedPDF, setMergedPDF] = useState(null);
  const fileInputRefs = useRef([React.createRef(), React.createRef()]);

  // Add one more file input
  const handleAddFile = () => {
    setFiles([...files, null]);
    fileInputRefs.current.push(React.createRef());
  };

  const handleFileChange = (idx, e) => {
    const newFiles = [...files];
    newFiles[idx] = e.target.files[0];
    setFiles(newFiles);
  };

  const handleRemoveFile = (idx) => {
    const newFiles = [...files];
    newFiles[idx] = null;
    setFiles(newFiles);
  };

  const handleMergeAndDownload = async () => {
    if (files.filter(Boolean).length < 2) return;
    setLoading(true);
    try {
      const formData = new FormData();
      files.forEach((file, idx) => {
        if (file) formData.append(`file${idx + 1}`, file);
      });

      const response = await axios.post(
        "http://localhost:8000/api/v1/wordToPDF1",
        formData,
        {
          responseType: "blob",
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setMergedPDF(response.data);

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "merged.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Merge failed. Please try again.");
    }
    setLoading(false);
  };

  // --- Split functionality added below ---
  const handleSplit = async () => {
    if (!mergedPDF) {
      alert("Please merge PDFs first!");
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", mergedPDF, "merged.pdf");

      const response = await axios.post(
        "http://localhost:8000/api/v1/splitPDF",
        formData,
        {
          responseType: "blob",
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "split.zip");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Split failed. Please try again.");
    }
    setLoading(false);
  };
  // --- End split functionality ---

  return (
    <div className="w-screen h-screen bg-[#BBD7FF] flex items-center justify-center m-0 p-0">
      {/* Main container with border and shadow */}
      <div className="flex w-full h-full bg-white border-[6px] border-[#BBD7FF] shadow-2xs overflow-hidden">

        {/* Left Column - 60% */}
        <div className="w-[60%] h-full p-6 flex flex-col items-center justify-center gap-8 bg-[#BBD7FF] shadow-2xs">

          {/* PDF Row with Headings */}
          <div className="flex items-end gap-4">
            {files.map((file, idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center gap-2">
                  <h3 className="text-base font-semibold text-black">{`PDF ${idx + 1}`}</h3>
                  <div
                    className="relative w-40 h-56 bg-[#BBD7FF] border-2 border-dashed border-black shadow flex items-center justify-center text-sm font-medium p-4 cursor-pointer"
                    onClick={() => fileInputRefs.current[idx].current && fileInputRefs.current[idx].current.click()}
                  >
                    <div className="bg-gray-300 w-full h-full flex items-center justify-center rounded p-4">
                      <span className="text-black text-center px-4">
                        {file ? file.name : `Here will be page ${idx + 1}`}
                      </span>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleFileChange(idx, e)}
                        style={{ display: "none" }}
                        ref={fileInputRefs.current[idx]}
                      />
                    </div>
                  </div>
                </div>
                {/* + Symbol between blocks, but not after the last */}
                {idx < files.length - 1 && (
                  <span className="text-4xl font-bold text-[#2C5E7A] mb-14">+</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Add One More File */}
          <div
            className="w-40 h-56 bg-[#E0ECFF] border-2 border-dashed border-black rounded flex items-center justify-center text-sm font-semibold text-black hover:bg-blue-300 cursor-pointer transition"
            onClick={handleAddFile}
          >
            + Add One More PDF
          </div>
        </div>

        {/* Divider */}
        <div className="w-[1px] bg-gray-300 shadow-md h-full"></div>

        {/* Right Column - 40% */}
        <div className="w-[40%] h-full p-6 flex flex-col items-center gap-6 bg-gray-100">

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              className="px-6 py-2 bg-gray-100 text-gray-700 border-1 border-gray-800 rounded-4xl hover:bg-gray-200 transition"
              onClick={handleMergeAndDownload}
              disabled={files.filter(Boolean).length < 2 || loading}
            >
              {loading ? "Merging..." : "Merge"}
            </button>
            <button
              className="px-6 py-2 bg-blue-500 text-white rounded-4xl hover:bg-blue-600 transition"
              onClick={handleSplit}
              disabled={!mergedPDF || loading}
            >
              Split
            </button>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-black text-center">Merge</h1>

          {/* ADDED PDFs List */}
          <div className="w-full max-w-sm">
            <h2 className="text-lg font-semibold text-black mb-4">ADDED PDFs</h2>
            {files.map((file, idx) => (
              <div key={idx} className="relative mb-4 w-full h-10 bg-white border border-gray-400 rounded flex items-center justify-between px-4 text-sm font-medium shadow">
                {file ? file.name : `PDF ${idx + 1}`}
                {file && (
                  <button className="text-black hover:text-black-600 font-bold text-lg" onClick={() => handleRemoveFile(idx)}>×</button>
                )}
              </div>
            ))}
          </div>

          <CustomButton
            label='Download Merge PDF'
            className="mt-65 shadow-2xl rounded-2xl hover:bg-gray-200 "
            onClick={handleMergeAndDownload}
            disabled={files.filter(Boolean).length < 2 || loading}
          />
          </div>
      </div>
    </div>
  );
};

export default MergeInterface;