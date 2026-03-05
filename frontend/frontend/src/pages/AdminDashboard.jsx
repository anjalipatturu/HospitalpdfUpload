import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);

  // Fetch all documents
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await axios.get("http://localhost:8000/admin/documents");
      setDocuments(res.data);
    } catch (error) {
      console.error("Error fetching documents", error);
    }
  };

  // Fetch single document details
  const fetchDocumentDetails = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:8000/admin/document/${id}`
      );
      setSelectedDoc(res.data);
    } catch (error) {
      console.error("Error fetching document details", error);
    }
  };

  const handleApprove = async (id) => {
    await axios.post(`http://localhost:8000/admin/approve/${id}`);
    alert("Approved Successfully");
    fetchDocuments();
    setSelectedDoc(null);
  };

  const handleReject = async (id) => {
    await axios.post(`http://localhost:8000/admin/reject/${id}`);
    alert("Rejected Successfully");
    fetchDocuments();
    setSelectedDoc(null);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      {/* Documents Table */}
      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Hospital</th>
            <th>Final Score</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr
              key={doc.id}
              style={{ cursor: "pointer" }}
              onClick={() => fetchDocumentDetails(doc.id)}
            >
              <td>{doc.id}</td>
              <td>{doc.hospital_name}</td>
              <td>{doc.final_score}</td>
              <td>{doc.status}</td>
              <td>{doc.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Detailed View */}
      {selectedDoc && (
        <div style={{ marginTop: "40px", border: "1px solid #ccc", padding: "20px" }}>
          <h2>Document Details</h2>

          <p><strong>Hospital:</strong> {selectedDoc.hospital_name}</p>
          <p><strong>Rule Score:</strong> {selectedDoc.rule_score}</p>
          <p><strong>LLM Score:</strong> {selectedDoc.llm_score}</p>
          <p><strong>Final Score:</strong> {selectedDoc.final_score}</p>
          <p><strong>Status:</strong> {selectedDoc.status}</p>

          <h3>AI Reasoning</h3>
          <p>{selectedDoc.reasoning}</p>

          <h3>Extracted Text</h3>
          <div
            style={{
              maxHeight: "200px",
              overflowY: "scroll",
              background: "#f9f9f9",
              padding: "10px"
            }}
          >
            {selectedDoc.extracted_text}
          </div>

          <div style={{ marginTop: "20px" }}>
            <button onClick={() => handleApprove(selectedDoc.id)}>
              Approve
            </button>

            <button
              onClick={() => handleReject(selectedDoc.id)}
              style={{ marginLeft: "10px" }}
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;