import React, { useState } from "react";
import axios from "axios";

function UploadForm() {
  const [file, setFile] = useState(null);
  const [code, setCode] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image!");

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5000/generate", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setCode(res.data.code);
    } catch (err) {
      console.error(err);
      alert("Failed to generate HTML/CSS");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="border p-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Generate HTML & CSS
        </button>
      </form>

      {code && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Generated Code:</h2>
          <textarea
            value={code}
            readOnly
            className="w-full h-80 p-2 border rounded bg-gray-100"
          />
        </div>
      )}
    </div>
  );
}

export default UploadForm;
