import ComplaintCard from "./ComplaintCard";

function ComplaintList({ complaints, fetchComplaints, isWarden }) {
  if (complaints.length === 0) {
    return (
      <p style={{ textAlign: "center", marginTop: "20px" }}>
        No complaints found.
      </p>
    );
  }

  return (
    <div className="complaint-list">
      {complaints.map((complaint) => (
        <ComplaintCard
          key={complaint._id}
          complaint={complaint}
          fetchComplaints={fetchComplaints}
          isWarden={isWarden}
        />
      ))}
    </div>
  );
}

export default ComplaintList;
