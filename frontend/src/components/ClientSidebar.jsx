import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ClientSidebar.css';

export default function ClientSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="client-sidebar">
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link active">
          <span className="sidebar-icon">🎟️</span> My Tickets
        </Link>
        <Link to="/create-ticket" className="sidebar-link">
          <span className="sidebar-icon">➕</span> Create Ticket
        </Link>
        <Link to="/profile" className="sidebar-link">
          <span className="sidebar-icon">👤</span> Profile
        </Link>
        
        <button type="button" className="sidebar-link" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span> Logout
        </button>
      </nav>
    </aside>
  );
}