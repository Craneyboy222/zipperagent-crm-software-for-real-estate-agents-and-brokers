import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/crm" className="hover:underline">CRM</Link></li>
        <li><Link to="/newsletters" className="hover:underline">Newsletters</Link></li>
        <li><Link to="/analytics" className="hover:underline">Analytics</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;