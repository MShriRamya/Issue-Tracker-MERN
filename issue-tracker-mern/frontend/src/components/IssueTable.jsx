import IssueRow from './IssueRow';
import React from 'react';

function IssueTable({ issues, onEdit, onDelete }) {
  return (
    <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-lg">
      <thead>
        <tr className="bg-blue-700 text-white text-left">
          <th className="py-3 px-6">Title</th>
          <th className="py-3 px-6">Owner</th>
          <th className="py-3 px-6">Status</th>
          <th className="py-3 px-6">Created</th>
          <th className="py-3 px-6">Effort</th>
          <th className="py-3 px-6">Due</th>
          <th className="py-3 px-6">Actions</th>
        </tr>
      </thead>
      <tbody>
        {issues.map(issue => (
          <IssueRow key={issue._id} issue={issue} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}

export default IssueTable;
