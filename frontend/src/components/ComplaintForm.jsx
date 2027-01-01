import { useState } from "react";
import { Send } from "lucide-react";

const CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: "",
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.studentName.trim().length < 2) {
      setValidationError("Student name must be at least 2 characters.");
      return;
    }
    if (formData.rollNumber.trim().length < 2) {
      setValidationError("Please enter a valid roll number.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      setValidationError("Please enter a valid email address.");
      return;
    }
    if (formData.location.trim().length < 2) {
      setValidationError("Please specify the campus location.");
      return;
    }
    if (formData.description.trim().length < 10) {
      setValidationError("Description must be at least 10 characters.");
      return;
    }

    const success = await onSubmit({
      ...formData,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      location: formData.location.trim(),
      description: formData.description.trim(),
    });

    if (success) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {validationError && (
        <div className="alert alert-error">{validationError}</div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="studentName">
            Student Name *
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className="form-control"
            placeholder="e.g. Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="rollNumber">
            Roll Number *
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className="form-control"
            placeholder="e.g. 23CSE101"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="e.g. aarav@college.edu"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">
            Category *
          </label>
          <select
            id="category"
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="location">
            Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className="form-control"
            placeholder="e.g. Academic Block B - Room 204"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="description">
            Complaint Description *
          </label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            placeholder="Describe the facility issue in detail (minimum 10 characters)..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          <Send size={16} />
          <span>{isSubmitting ? "Submitting..." : "Submit Complaint"}</span>
        </button>
      </div>
    </form>
  );
}
export default ComplaintForm;
