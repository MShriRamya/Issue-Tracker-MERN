import { useState, useEffect } from 'react';
import React from 'react';

function IssueForm({ onSubmit, selectedIssue, onCancel }) {
  const [form, setForm] = useState({
    title: '', owner: '', status: 'Open',
    effort: '', due: ''
  });

  useEffect(() => {
    if (selectedIssue) {
      setForm({
        ...selectedIssue,
        due: selectedIssue.due ? selectedIssue.due.substring(0, 10) : ''
      });
    } else {
      setForm({ title: '', owner: '', status: 'Open', effort: '', due: '' });
    }
  }, [selectedIssue]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = e => {
    e.preventDefault();
    onSubmit({ ...form, effort: Number(form.effort) });
  };

  return (
    <form 
      onSubmit={submitHandler} 
      className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-8 space-y-6"
    >
      <div>
        <label className="block text-gray-700 font-medium mb-1" htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="owner">Owner</label>
          <input
            id="owner"
            name="owner"
            value={form.owner}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Open</option>
            <option>Assigned</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="effort">Effort (days)</label>
          <input
            id="effort"
            name="effort"
            type="number"
            value={form.effort}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="due">Due Date</label>
          <input
            id="due"
            name="due"
            type="date"
            value={form.due}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex gap-4 justify-end">
        {selectedIssue && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 rounded-full px-6 py-3 hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-full px-8 py-3 font-semibold hover:bg-blue-700 transition"
        >
          {selectedIssue ? "Update Issue" : "Add Issue"}
        </button>
      </div>
    </form>
  );
}

export default IssueForm;
