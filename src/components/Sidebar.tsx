import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li><Link to="/properties" className="block py-2 hover:bg-gray-300">Properties</Link></li>
          <li><Link to="/leads" className="block py-2 hover:bg-gray-300">Leads</Link></li>
          <li><Link to="/campaigns" className="block py-2 hover:bg-gray-300">Campaigns</Link></li>
          <li><Link to="/demos" className="block py-2 hover:bg-gray-300">Demos</Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;