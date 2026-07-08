import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { clearAuth, getUser } from "../utils/auth";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintList from "../components/ComplaintList";

function StudentDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = useCallback(async () => {
    try {
      // Backend automatically scopes this to the logged-in student's own complaints
      const res = await API.get("/complaints");
      setComplaints(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  const pendingCount = complaints.filter((c) => c.status === "Pending").length;
  const inProgressCount = complaints.filter((c) => c.status === "In-Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1>Student Dashboard</h1>
          <p className="muted">Welcome, {user?.name} · Room {user?.roomNumber || "—"}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-number">{pendingCount}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{inProgressCount}</span>
          <span className="stat-label">In-Progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{resolvedCount}</span>
          <span className="stat-label">Resolved</span>
        </div>
      </div>

      <ComplaintForm fetchComplaints={fetchComplaints} />

      <h2 className="section-title">Your Complaints</h2>
      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <ComplaintList
          complaints={complaints}
          fetchComplaints={fetchComplaints}
          isWarden={false}
        />
      )}
    </div>
  );
}

export default StudentDashboard;
