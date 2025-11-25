import React from 'react';

function IssueRow({ issue, onEdit, onDelete }) {
  return (
    <tr className="border-b border-gray-300 hover:bg-gray-100">
      <td className="py-4 px-6 text-blue-900 font-semibold">{issue.title}</td>
      <td className="py-4 px-6">{issue.owner}</td>
      <td className="py-4 px-6 capitalize">{issue.status}</td>
      <td className="py-4 px-6">{new Date(issue.created).toLocaleDateString()}</td>
      <td className="py-4 px-6">{issue.effort}</td>
      <td className="py-4 px-6">{issue.due ? new Date(issue.due).toLocaleDateString() : '-'}</td>
      <td className="py-4 px-6 space-x-3">
        <button
          onClick={() => onEdit(issue)}
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition-colors duration-300"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(issue._id)}
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition-colors duration-300"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default IssueRow;
