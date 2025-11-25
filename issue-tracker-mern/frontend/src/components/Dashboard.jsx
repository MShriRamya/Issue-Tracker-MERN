import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api/issues';

function Dashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setIssues(data))
      .catch(err => console.error("Failed to fetch issues:", err));
  }, []);

  return (
    <div className="min-h-screen bg-blue-50 p-10">
      <h1 className="max-w-7xl mx-auto text-5xl font-extrabold text-gray-900 mb-12">
        Issue Description
      </h1>
      <div className="max-w-7xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {issues.map(issue => (
          <div
            key={issue._id}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow cursor-pointer"
          >
            <h2 className="text-3xl font-semibold text-blue-800 mb-4 leading-snug">
              {issue.title}
            </h2>
            <div className="text-gray-600 space-y-1">
              <p><span className="font-semibold">Owner:</span> {issue.owner}</p>
              <p><span className="font-semibold">Status:</span> {issue.status}</p>
              <p><span className="font-semibold">Created:</span> {new Date(issue.created).toLocaleDateString()}</p>
              <p><span className="font-semibold">Effort:</span> {issue.effort} days</p>
              <p><span className="font-semibold">Due:</span> {issue.due ? new Date(issue.due).toLocaleDateString() : "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
