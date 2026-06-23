import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ITStaffSidebar from '../components/ITStaffSidebar';
import TicketCard from '../components/TicketCard';
import './ClientDashboard.css';
import './ITStaffDashboard.css';

export default function ITStaffDashboard() {
  const user = JSON.parse(localStorage.getItem('user'));

  const [tickets, setTickets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  useEffect(() => {
    fetch(`http://88.200.63.148:30177/api/tickets?assigned_to=${user.id}`)
      .then(res => res.json())
      .then(data => setTickets(Array.isArray(data) ? data : []))
      .catch(err => console.error('Failed to fetch tickets:', err));

    fetch('http://88.200.63.148:30177/api/tickets/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to fetch categories:', err));
  }, []);

  const handleReset = () => {
    setSearch('');
    setCategoryFilter('');
    setDateFrom('');
    setDateTo('');
    setSortBy('created_at');
  };

  const filtered = tickets
    .filter(t => {
      const q = search.toLowerCase();
      if (q && !String(t.id).includes(q) && !t.title?.toLowerCase().includes(q) && !t.client_name?.toLowerCase().includes(q)) return false;
      if (categoryFilter && t.category_name !== categoryFilter) return false;
      if (dateFrom && new Date(t.created_at) < new Date(dateFrom)) return false;
      if (dateTo && new Date(t.created_at) > new Date(dateTo + 'T23:59:59')) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'updated_at') return new Date(b.updated_at) - new Date(a.updated_at);
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/it-dashboard" />
      <div className="client-dashboard-body">
        <ITStaffSidebar />
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">Advanced Search & Filtering</h1>
          <p className="it-subtitle">Refine results across ticket metadata. Use Reset to return to defaults.</p>

          <div className="it-filters">
            <div className="it-filter-row">
              <div className="it-filter-field">
                <label>Search</label>
                <input
                  type="text"
                  placeholder="Search by Ticket ID, user, or title..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <span className="it-filter-hint">e.g., 431 or 'VPN'</span>
              </div>
              <div className="it-filter-field">
                <label>Category</label>
                <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                  <option value="">Select category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
                <span className="it-filter-hint">e.g., Network, Software, Hardware</span>
              </div>
            </div>
            <div className="it-filter-row">
              <div className="it-filter-field">
                <label>Date From</label>
                <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
                <span className="it-filter-hint">Created date start</span>
              </div>
              <div className="it-filter-field">
                <label>Date To</label>
                <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} />
                <span className="it-filter-hint">Created date end</span>
              </div>
              <div className="it-filter-field">
                <label>Sort By</label>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  <option value="created_at">Created Date</option>
                  <option value="updated_at">Last Updated</option>
                </select>
                <span className="it-filter-hint">Created Date / Last Updated</span>
              </div>
            </div>
            <div className="it-filter-buttons">
              <button className="it-reset-btn" onClick={handleReset}>Reset Filters</button>
              <button className="it-apply-btn" onClick={() => {}}>Apply Filters</button>
            </div>
          </div>

          <div className="client-ticket-list">
            {filtered.length === 0 ? (
              <p className="client-no-tickets">No tickets match your filters.</p>
            ) : (
              filtered.map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} extraInfo={ticket.client_name ? `User: ${ticket.client_name}` : null} />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
