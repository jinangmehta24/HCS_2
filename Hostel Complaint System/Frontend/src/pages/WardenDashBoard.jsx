import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { clearAuth, getUser } from "../utils/auth";
import ComplaintList from "../components/ComplaintList";

const FILTERS = ["All", "Pending", "In-Progress", "Resolved"];

function WardenDashBoard() {
  const navigate = useNavigate();
  const user = getUser();
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchComplaints = useCallback(async () => {
    try {
      // Backend returns every complaint (with student info populated) for a warden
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

  const visibleComplaints =
    filter === "All"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  const pendingCount = complaints.filter((c) => c.status === "Pending").length;
  const inProgressCount = complaints.filter((c) => c.status === "In-Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1>Warden Dashboard</h1>
          <p className="muted">Welcome, {user?.name}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-number">{complaints.length}</span>
          <span className="stat-label">Total</span>
        </div>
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

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <ComplaintList
          complaints={visibleComplaints}
          fetchComplaints={fetchComplaints}
          isWarden={true}
        />
      )}
    </div>
  );
}

export default WardenDashBoard;
