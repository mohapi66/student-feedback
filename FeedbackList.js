import React from "react";

const FeedbackList = ({ feedback }) => {
  if (feedback.length === 0) {
    return <p className="no-feedback">No feedback yet. Be the first!</p>;
  }

  return (
    <div className="feedback-list">
      <h2>All Feedback</h2>
      {feedback.map((fb) => (
        <div key={fb.id} className="feedback-card">
          <h3>{fb.studentName}</h3>
          <p><strong>Course:</strong> {fb.courseCode}</p>
          <p><strong>Rating:</strong> {"★".repeat(fb.rating)} ({fb.rating}/5)</p>
          <p className="comment">"{fb.comments}"</p>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;