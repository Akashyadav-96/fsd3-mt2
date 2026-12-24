import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  PlusCircle,
  RefreshCw,
} from 'lucide-react';
import ComplaintList from '../components/ComplaintList';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    recentComplaints: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadInitialStats = async () => {
      try {
        const response = await getDashboardStats();
        if (isMounted) {
          setStats(response.data);
          setError('');
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load dashboard data.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialStats();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution status
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="button" className="btn btn-secondary" onClick={fetchStats}>
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>
          <Link to="/submit" className="btn btn-primary">
            <PlusCircle size={16} />
            <span>New Complaint</span>
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card loading-box">
          <div className="spinner" />
          <p>Loading dashboard statistics...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div>
                <div className="stat-label">Total Complaints</div>
                <div className="stat-value">{stats.total}</div>
              </div>
              <div className="stat-icon total">
                <ClipboardList size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">Pending</div>
                <div className="stat-value">{stats.pending}</div>
              </div>
              <div className="stat-icon pending">
                <Clock size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">In Progress</div>
                <div className="stat-value">{stats.inProgress}</div>
              </div>
              <div className="stat-icon progress">
                <Loader2 size={24} />
              </div>
            </div>

            <div className="stat-card">
              <div>
                <div className="stat-label">Resolved</div>
                <div className="stat-value">{stats.resolved}</div>
              </div>
              <div className="stat-icon resolved">
                <CheckCircle2 size={24} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Complaints</h2>
              <Link to="/complaints" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>

            <ComplaintList complaints={stats.recentComplaints} compact />
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
