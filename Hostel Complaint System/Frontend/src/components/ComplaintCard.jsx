import API from "../services/api";

const STATUS_FLOW = {
  Pending: "In-Progress",
  "In-Progress": "Resolved",
  Resolved: "Pending",
};

function ComplaintCard({ complaint, fetchComplaints, isWarden }) {
  // Update Complaint Status (warden only)
  const updateStatus = async () => {
    const nextStatus = STATUS_FLOW[complaint.status] || "Pending";

    try {
      await API.patch(`/complaints/${complaint._id}`, {
        status: nextStatus,
      });

      fetchComplaints();
    } catch (error) {
      console.error("Error updating complaint:", error);
    }
  };

  // Delete Complaint (warden only)
  const deleteComplaint = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/complaints/${complaint._id}`);
      fetchComplaints();
    } catch (error) {
      console.error("Error deleting complaint:", error);
    }
  };

  // For a warden, createdBy is populated with the student's account info
  const studentContact =
    isWarden && complaint.createdBy && typeof complaint.createdBy === "object"
      ? complaint.createdBy.email
      : null;

  return (
    <div className="card">
      <h3>{complaint.studentName}</h3>
      {studentContact && <p className="muted">{studentContact}</p>}

      <p>
        <strong>Room:</strong> {complaint.roomNumber}
      </p>

      <p>
        <strong>Type:</strong> {complaint.complaintType}
      </p>

      <p>
        <strong>Description:</strong> {complaint.description}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={`status-badge status-${complaint.status.replace("-", "")}`}>
          {complaint.status}
        </span>
      </p>

      {isWarden && (
        <div className="card-actions">
          <button onClick={updateStatus}>Advance Status</button>
          <button className="delete" onClick={deleteComplaint}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ComplaintCard;
