import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleCreateComplaint = async (formData) => {
    try {
      setIsSubmitting(true);
      setError('');
      setSuccessMessage('');
      await createComplaint(formData);
      setSuccessMessage(
        'Your complaint has been submitted with status "Pending".'
      );
      return true;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Submit Complaint</h1>
          <p className="page-subtitle">
            Report a campus facility issue for maintenance and tracking
          </p>
        </div>

        <Link to="/complaints" className="btn btn-secondary">
          <ArrowLeft size={16} />
          <span>Back to All Complaints</span>
        </Link>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}

        {successMessage && (
          <div className="alert alert-success">
            <CheckCircle2 size={18} />
            <span>{successMessage}</span>
          </div>
        )}

        <ComplaintForm
          onSubmit={handleCreateComplaint}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}

export default SubmitComplaint;
