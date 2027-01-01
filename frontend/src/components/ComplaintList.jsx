import { Link } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

function ComplaintList({
  complaints,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
  compact = false,
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="empty-state">
        <p>No complaints found.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll Number</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>
                <div style={{ fontWeight: 600 }}>{complaint.studentName}</div>
                {!compact && (
                  <div style={{ fontSize: "0.8rem", color: "#64748b" }}>
                    {complaint.email}
                  </div>
                )}
              </td>
              <td>
                <strong>{complaint.rollNumber}</strong>
              </td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              <td>
                {new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td>
                <div className="actions-cell">
                  <Link
                    to={`/complaints/${complaint._id}`}
                    className="btn btn-secondary btn-sm"
                    title="View Details"
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </Link>

                  {!compact && onStatusChange && (
                    <select
                      className="inline-status-select"
                      value={complaint.status}
                      disabled={updatingId === complaint._id}
                      onChange={(e) =>
                        onStatusChange(complaint._id, e.target.value)
                      }
                      aria-label={`Change status for ${complaint.rollNumber}`}
                    >
                      {STATUS_OPTIONS.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  )}

                  {!compact && onDelete && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      disabled={deletingId === complaint._id}
                      onClick={() => onDelete(complaint._id)}
                      title="Delete Complaint"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ComplaintList;
