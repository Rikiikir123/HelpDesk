import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import AdminSidebar from '../components/AdminSidebar';
import AdminTicketRow from '../components/AdminTicketRow';
import './ClientDashboard.css';
import './AdminTickets.css';

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetch('http://88.200.63.148:30177/api/admin/tickets')
      .then(res => res.json())
      .then(data => setTickets(Array.isArray(data) ? data : []))
      .catch(err => console.error('Failed to fetch tickets:', err));
  }, []);

  const filtered = tickets
    .filter(t => {
      const q = search.toLowerCase();
      if (q && !String(t.id).includes(q) && !t.title?.toLowerCase().includes(q) && !t.user_name?.toLowerCase().includes(q)) return false;
      if (statusFilter && t.status !== statusFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at);
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/admin-dashboard" />
      <div className="client-dashboard-body">
        <AdminSidebar />
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">All Tickets</h1>

          <div className="admin-ticket-filters">
            <input
              type="text"
              placeholder="Search by ID, title, or user..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="admin-ticket-search"
            />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="admin-ticket-status-select"
            >
              <option value="">All statuses</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="admin-ticket-status-select"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Client</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(t => (
                  <AdminTicketRow key={t.id} ticket={t} />
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="client-no-tickets">No tickets found.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
