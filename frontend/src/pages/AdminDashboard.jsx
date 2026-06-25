import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import AdminSidebar from '../components/AdminSidebar';
import './ClientDashboard.css';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch('http://88.200.63.148:30177/api/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error('Failed to fetch stats:', err));
  }, []);

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/admin-dashboard" />
      <div className="client-dashboard-body">
        <AdminSidebar />
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">Admin Dashboard</h1>

          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span className="admin-stat-icon">🎟️</span>
              <div>
                <p className="admin-stat-label">Total Tickets</p>
                <p className="admin-stat-value">{stats?.total_tickets ?? '—'}</p>
              </div>
            </div>
            <div className="admin-stat-card">
              <span className="admin-stat-icon">🟢</span>
              <div>
                <p className="admin-stat-label">Open Tickets</p>
                <p className="admin-stat-value">{stats?.open_tickets ?? '—'}</p>
              </div>
            </div>
            <div className="admin-stat-card">
              <span className="admin-stat-icon">✅</span>
              <div>
                <p className="admin-stat-label">Closed Tickets</p>
                <p className="admin-stat-value">{stats?.closed_tickets ?? '—'}</p>
              </div>
            </div>
            <div className="admin-stat-card">
              <span className="admin-stat-icon">👤</span>
              <div>
                <p className="admin-stat-label">Total Clients</p>
                <p className="admin-stat-value">{stats?.total_users ?? '—'}</p>
              </div>
            </div>
            <div className="admin-stat-card">
              <span className="admin-stat-icon">🛠️</span>
              <div>
                <p className="admin-stat-label">IT Staff Members</p>
                <p className="admin-stat-value">{stats?.total_staff ?? '—'}</p>
              </div>
            </div>
            <div className="admin-stat-card">
              <span className="admin-stat-icon">⭐</span>
              <div>
                <p className="admin-stat-label">Avg. Rating</p>
                <p className="admin-stat-value">{stats?.avg_rating ?? '—'} / 5</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
