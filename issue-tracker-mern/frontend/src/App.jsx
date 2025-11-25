import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import IssueList from './components/IssueList';
import React from 'react';

function App() {
  return (
    <Router>
      <nav className="bg-blue-100 shadow-md p-5 flex space-x-8">
        {/* Moved Issues link first */}
        <Link
          to="/issues"
          className="text-blue-700 font-semibold text-lg hover:text-blue-900 hover:underline transition-colors duration-200"
        >
          Issues
        </Link>
        {/* Dashboard link second */}
        <Link
          to="/"
          className="text-blue-700 font-semibold text-lg hover:text-blue-900 hover:underline transition-colors duration-200"
        >
          Dashboard
        </Link>
      </nav>

      <main className="p-10 max-w-7xl mx-auto bg-blue-50 rounded-lg min-h-screen shadow-inner">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/issues" element={<IssueList />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
