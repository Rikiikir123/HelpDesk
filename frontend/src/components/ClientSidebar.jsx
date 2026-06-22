import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './ClientSidebar.css';

export default function ClientSidebar() {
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
        <Link to="/dashboard" className={linkClass('/dashboard')}>
          <span className="sidebar-icon">🎟️</span> My Tickets
        </Link>
        <Link to="/create-ticket" className={linkClass('/create-ticket')}>
          <span className="sidebar-icon">➕</span> Create Ticket
        </Link>
        <Link to="/profile" className={linkClass('/profile')}>
          <span className="sidebar-icon">👤</span> Profile
        </Link>
        
        <button type="button" className="sidebar-link" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span> Logout
        </button>
      </nav>
    </aside>
  );
}