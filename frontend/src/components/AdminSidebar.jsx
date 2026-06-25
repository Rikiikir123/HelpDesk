import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './ClientSidebar.css';

export default function AdminSidebar() {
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
        <Link to="/admin-dashboard" className={linkClass('/admin-dashboard')}>
          <span className="sidebar-icon">📊</span> Dashboard
        </Link>
        <Link to="/admin-users" className={linkClass('/admin-users')}>
          <span className="sidebar-icon">👥</span> Users
        </Link>
        <Link to="/admin-tickets" className={linkClass('/admin-tickets')}>
          <span className="sidebar-icon">🎟️</span> Tickets
        </Link>

        <button type="button" className="sidebar-link" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span> Logout
        </button>
      </nav>
    </aside>
  );
}
