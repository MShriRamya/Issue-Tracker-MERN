import { useState, useEffect } from 'react';
import IssueTable from './IssueTable';
import IssueForm from './IssueForm';
import React from 'react';

const API_URL = 'http://localhost:5000/api/issues';

function IssueList() {
  const [issues, setIssues] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchIssues();
  }, []);

  async function fetchIssues() {
    const res = await fetch(API_URL);
    setIssues(await res.json());
  }

  async function addOrUpdateIssue(issue) {
    if (selected) {
      await fetch(`${API_URL}/${selected._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issue),
      });
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issue),
      });
    }
    fetchIssues();
    setSelected(null);
  }

  async function deleteIssue(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchIssues();
  }

  return (
    <div className="p-8 max-w-6xl mx-auto bg-white rounded-xl shadow-xl">
      <h2 className="text-4xl font-extrabold mb-10 text-blue-800 text-center">Issue Tracker</h2>
      <IssueForm onSubmit={addOrUpdateIssue} selectedIssue={selected} onCancel={() => setSelected(null)} />
      <IssueTable issues={issues} onEdit={setSelected} onDelete={deleteIssue} />
    </div>
  );
}

export default IssueList;
