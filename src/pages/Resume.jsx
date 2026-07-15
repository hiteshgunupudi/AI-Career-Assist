import { UploadCloud } from "lucide-react";
import { useState } from "react";
import API from "../services/api";

function Resume() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("user_id", user.id);

    try {
      const res = await API.post("/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Resume upload failed.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        Resume Upload
      </h1>

      <p className="mt-2 text-slate-400">
        Upload your resume to receive AI-powered analysis.
      </p>

      <div className="mt-10 border-2 border-dashed border-slate-700 rounded-2xl p-16 text-center">

        <UploadCloud
          size={70}
          className="mx-auto text-blue-500"
        />

        <h2 className="mt-5 text-2xl font-bold text-white">
          Upload Your Resume
        </h2>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="mt-6 text-white"
        />

        <button
          onClick={handleUpload}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Upload Resume
        </button>

      </div>

    </div>
  );
}

export default Resume;