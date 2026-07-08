import { useState } from "react";
import API from "../services/api";

function ComplaintForm({ fetchComplaints }) {
  const [formData, setFormData] = useState({
    roomNumber: "",
    complaintType: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      // studentName/createdBy are derived server-side from the logged-in user
      await API.post("/complaints", formData);

      setFormData({
        roomNumber: "",
        complaintType: "",
        description: "",
      });

      fetchComplaints();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>File a New Complaint</h2>

      {error && <p className="auth-error">{error}</p>}

      <input
        type="text"
        name="roomNumber"
        placeholder="Room Number"
        value={formData.roomNumber}
        onChange={handleChange}
        required
      />

      <select
        name="complaintType"
        value={formData.complaintType}
        onChange={handleChange}
        required
      >
        <option value="" disabled>
          Select Complaint Type
        </option>
        <option value="Electrical">Electrical</option>
        <option value="Plumbing">Plumbing</option>
        <option value="Furniture">Furniture</option>
        <option value="Internet">Internet</option>
        <option value="Cleanliness">Cleanliness</option>
        <option value="Other">Other</option>
      </select>

      <textarea
        name="description"
        placeholder="Describe the issue..."
        value={formData.description}
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  );
}

export default ComplaintForm;
