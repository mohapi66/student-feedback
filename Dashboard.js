import React from "react";

const Dashboard = ({ feedback }) => {
  const total = feedback.length;
  const avgRating = total > 0
    ? (feedback.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1)
    : 0;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="stat">
          <h3>{total}</h3>
          <p>Total Feedback</p>
        </div>
        <div className="stat">
          <h3>{avgRating} stars</h3>
          <p>Average Rating</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;