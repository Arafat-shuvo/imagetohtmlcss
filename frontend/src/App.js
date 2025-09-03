import React from "react";
import UploadForm from "./components/UploadForm";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-4">Picture to HTML & CSS</h1>
      <UploadForm />
    </div>
  );
}

export default App;
