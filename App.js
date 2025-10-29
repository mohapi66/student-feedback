import React, { useState, useEffect } from "react";
import axios from "axios";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedback = async () => {
    try {
      const res = await axios.get("http://localhost:5000/feedback");
      setFeedback(res.data);
      setLoading(false);
    } catch (err) {
      alert("Failed to load feedback");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmitSuccess = () => {
    fetchFeedback(); // ← REFRESH LIST & DASHBOARD
  };

  return (
    <div className="App">
      <header>
        <h1>Student Feedback App</h1>
      </header>

      <div className="container">
        <Dashboard feedback={feedback} />

        <div className="main-content">
          <FeedbackForm onSubmitSuccess={handleSubmitSuccess} />
          {loading ? <p>Loading feedback...</p> : <FeedbackList feedback={feedback} />}
        </div>
      </div>
    </div>
  );
}

export default App;