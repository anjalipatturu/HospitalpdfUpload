import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setMessage("⚠ Please select a PDF file.");
      return;
    }

    if (file.type !== "application/pdf") {
      setMessage("❌ Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("Uploading...");

      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      setMessage("✅ " + data.message);
      setFile(null);
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload failed. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <><div style={{
      padding: "40px",
      fontFamily: "Arial",
      maxWidth: "500px",
      margin: "auto",
      textAlign: "center"
    }}>
      <h1>🏥 JeevanDhara Hospital Case Upload</h1>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])} />

      <br /><br />

      <button
        onClick={handleUpload}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "Uploading..." : "Upload PDF"}
      </button>

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>
        {message}
      </p>
    </div><Router>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router></>
  );
}

export default App;