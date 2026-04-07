import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <FileText size={24} color="var(--primary-color)" />
        AI Resume Builder
      </Link>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Link to="/build" className="btn btn-primary" style={{ padding: '8px 16px' }}>
          Build Resume
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
