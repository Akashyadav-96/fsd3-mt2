import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import {
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from '../services/complaint.service';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await getComplaintById(id);
        setComplaint(response.data);
        setSelectedStatus(response.data.status);
      } catch (err) {
        setError(err.message || 'Failed to load complaint details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleStatusUpdate = async () => {
    try {
      setSaving(true);
      setError('');
      setSuccessMessage('');
      const response = await updateComplaint(id, { status: selectedStatus });
      setComplaint(response.data);
      setSuccessMessage(`Complaint status updated to "${selectedStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this complaint?'
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      setError('');
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Complaint Details</h1>
          <p className="page-subtitle">
            View full complaint record and update resolution status
          </p>
        </div>

        <Link to="/complaints" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Back to All Complaints</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      {loading ? (
        <div className="card loading-box">
          <div className="spinner" />
          <p>Loading complaint details...</p>
        </div>
      ) : !complaint ? (
        <div className="card empty-state">
          <p>Complaint record not found.</p>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              Complaint #{complaint._id.slice(-6).toUpperCase()}
            </h2>
            <StatusBadge status={complaint.status} />
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <div className="detail-label">Student Name</div>
              <div className="detail-value">{complaint.studentName}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Roll Number</div>
              <div className="detail-value">{complaint.rollNumber}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Email Address</div>
              <div className="detail-value">{complaint.email}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Category</div>
              <div className="detail-value">{complaint.category}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Location</div>
              <div className="detail-value">{complaint.location}</div>
            </div>

            <div className="detail-item">
              <div className="detail-label">Created Date</div>
              <div className="detail-value">
                {new Date(complaint.createdAt).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </div>
            </div>

            <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
              <div className="detail-label">Description</div>
              <div className="detail-value" style={{ whiteSpace: 'pre-line' }}>
                {complaint.description}
              </div>
            </div>
          </div>

          <div className="status-update-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <label htmlFor="statusSelect" className="form-label" style={{ margin: 0 }}>
                Update Status:
              </label>
              <select
                id="statusSelect"
                className="form-control"
                style={{ width: '180px' }}
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleStatusUpdate}
                disabled={saving}
              >
                <Save size={16} />
                <span>{saving ? 'Updating...' : 'Update Status'}</span>
              </button>
            </div>

            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              <Trash2 size={16} />
              <span>{deleting ? 'Deleting...' : 'Delete Complaint'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComplaintDetails;
