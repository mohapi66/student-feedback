import React, { useState } from "react";
import axios from "axios";

const FeedbackForm = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    studentName: "",
    courseCode: "",
    comments: "",
    rating: 5,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.studentName.trim()) newErrors.studentName = "Name is required";
    if (!formData.courseCode.trim()) newErrors.courseCode = "Course code is required";
    if (!formData.comments.trim()) newErrors.comments = "Comments are required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await axios.post("http://localhost:5000/feedback", formData);
      setFormData({ studentName: "", courseCode: "", comments: "", rating: 5 });
      alert("Feedback submitted successfully!");
      onSubmitSuccess(); // ← THIS REFRESHES THE LIST & DASHBOARD
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || "Submission failed"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., John Doe"
          />
          {errors.studentName && <span className="error">{errors.studentName}</span>}
        </div>

        <div className="form-group">
          <label>Course Code</label>
          <input
            type="text"
            name="courseCode"
            value={formData.courseCode}
            onChange={handleChange}
            placeholder="e.g., BIWA2110"
          />
          {errors.courseCode && <span className="error">{errors.courseCode}</span>}
        </div>

        <div className="form-group">
          <label>Comments</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows="4"
            placeholder="Share your thoughts..."
          />
          {errors.comments && <span className="error">{errors.comments}</span>}
        </div>

        <div className="form-group">
          <label>Rating (1–5)</label>
          <div className="rating">
            {[1, 2, 3, 4, 5].map((val) => (
              <label key={val}>
                <input
                  type="radio"
                  name="rating"
                  value={val}
                  checked={formData.rating == val}
                  onChange={handleChange}
                />
                {val} stars
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;