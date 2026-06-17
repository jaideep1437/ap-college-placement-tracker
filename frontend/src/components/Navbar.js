import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          🎓 <span>AP Placements</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/colleges" className={pathname.startsWith('/colleges') ? 'active' : ''}>Colleges</Link>
          <Link to="/compare" className={pathname === '/compare' ? 'active' : ''}>Compare</Link>
        </div>
      </div>
    </nav>
  );
}
