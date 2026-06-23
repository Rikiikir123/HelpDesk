import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './ClientSidebar.css';

export default function ITStaffSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const linkClass = (path) =>
    location.pathname === path ? 'sidebar-link active' : 'sidebar-link';

  return (
    <aside className="client-sidebar">
      <nav className="sidebar-nav">
        <Link to="/it-dashboard" className={linkClass('/it-dashboard')}>
          <span className="sidebar-icon">🎟️</span> My Tickets
        </Link>
        <Link to="/it-resolved" className={linkClass('/it-resolved')}>
          <span className="sidebar-icon">✅</span> My Resolved Tickets
        </Link>

        <button type="button" className="sidebar-link" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span> Logout
        </button>
      </nav>
    </aside>
  );
}
