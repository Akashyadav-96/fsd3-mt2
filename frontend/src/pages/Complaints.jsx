import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, RotateCcw, Search } from 'lucide-react';
import ComplaintList from '../components/ComplaintList';
import {
  deleteComplaint,
  getAllComplaints,
  updateComplaint,
} from '../services/complaint.service';

const CATEGORIES = [
  'All',
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved'];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumberSearch, setRollNumberSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        const response = await getAllComplaints({
          rollNumber: rollNumberSearch,
          category: categoryFilter,
          status: statusFilter,
        });
        if (isMounted) {
          setComplaints(response.data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch complaints.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }, 250);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [rollNumberSearch, categoryFilter, statusFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      setError('');
      setFeedback('');
      const response = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? response.data : item))
      );
      setFeedback(`Status updated to "${newStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint?'
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      setFeedback('');
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setFeedback('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetFilters = () => {
    setRollNumberSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage complaints
          </p>
        </div>

        <Link to="/submit" className="btn btn-primary">
          <PlusCircle size={16} />
          <span>Submit Complaint</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      <div className="card">
        <div className="filters-bar">
          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              className="form-control"
              placeholder="Search by Roll Number..."
              value={rollNumberSearch}
              onChange={(e) => setRollNumberSearch(e.target.value)}
            />
          </div>

          <select
            className="form-control"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by Category"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by Status"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetFilters}
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
        </div>

        {loading ? (
          <div className="loading-box">
            <div className="spinner" />
            <p>Loading complaints...</p>
          </div>
        ) : (
          <ComplaintList
            complaints={complaints}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            updatingId={updatingId}
            deletingId={deletingId}
          />
        )}
      </div>
    </div>
  );
}

export default Complaints;
