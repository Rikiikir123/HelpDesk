import React from 'react';
import { Link } from 'react-router-dom';
import './ClientSidebar.css';

export default function ClientSidebar() {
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
        
        <div className="sidebar-spacer"></div>
        
        <Link to="/logout" className="sidebar-link">
          <span className="sidebar-icon">🚪</span> Logout
        </Link>
      </nav>
    </aside>
  );
}