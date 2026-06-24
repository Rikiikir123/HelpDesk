import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ITStaffSidebar from '../components/ITStaffSidebar';
import './ClientDashboard.css';
import './ITStaffDashboard.css';

function StarDisplay({ stars }) {
  return (
    <span className="resolved-stars">
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ color: s <= stars ? '#f59e0b' : '#e5e7eb', fontSize: '1rem' }}>★</span>
      ))}
    </span>
  );
}

export default function ITStaffResolved() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const [tickets, setTickets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  useEffect(() => {
    fetch(`http://88.200.63.148:30177/api/tickets?assigned_to=${user.id}&status=closed`)
      .then(res => res.json())
      .then(data => setTickets(Array.isArray(data) ? data : []))
      .catch(err => console.error('Failed to fetch resolved tickets:', err));

    fetch('http://88.200.63.148:30177/api/tickets/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to fetch categories:', err));
  }, []);

  const handleReset = () => {
    setSearch('');
    setCategoryFilter('');
    setRatingFilter('');
    setDateFrom('');
    setDateTo('');
    setSortBy('created_at');
  };

  const filtered = tickets
    .filter(t => {
      const q = search.toLowerCase();
      if (q && !String(t.id).includes(q) && !t.title?.toLowerCase().includes(q) && !t.client_name?.toLowerCase().includes(q)) return false;
      if (categoryFilter && t.category_name !== categoryFilter) return false;
      if (ratingFilter && String(t.rating_stars) !== ratingFilter) return false;
      if (dateFrom && new Date(t.created_at) < new Date(dateFrom)) return false;
      if (dateTo && new Date(t.created_at) > new Date(dateTo + 'T23:59:59')) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'updated_at') return new Date(b.updated_at) - new Date(a.updated_at);
      if (sortBy === 'rating') return (b.rating_stars || 0) - (a.rating_stars || 0);
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/it-dashboard" />
      <div className="client-dashboard-body">
        <ITStaffSidebar />
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">My Resolved Tickets</h1>
          <p className="it-subtitle">Closed tickets assigned to you, with client ratings.</p>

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
              <div className="it-filter-field">
                <label>Rating</label>
                <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
                  <option value="">Select rating</option>
                  <option value="5">★★★★★ (5)</option>
                  <option value="4">★★★★☆ (4)</option>
                  <option value="3">★★★☆☆ (3)</option>
                  <option value="2">★★☆☆☆ (2)</option>
                  <option value="1">★☆☆☆☆ (1)</option>
                </select>
                <span className="it-filter-hint">1–5 stars</span>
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
                  <option value="rating">Rating</option>
                </select>
                <span className="it-filter-hint">Created Date / Last Updated / Rating</span>
              </div>
            </div>
            <div className="it-filter-buttons">
              <button className="it-reset-btn" onClick={handleReset}>Reset Filters</button>
            </div>
          </div>

          <div className="client-ticket-list">
            {filtered.length === 0 ? (
              <p className="client-no-tickets">No resolved tickets found.</p>
            ) : (
              filtered.map(ticket => (
                <div key={ticket.id} className="resolved-card" onClick={() => navigate(`/ticket/${ticket.id}`)}>
                  <div className="resolved-card-inner">
                    <div className="ticket-card-avatar" />
                    <div className="resolved-card-info">
                      <p className="ticket-card-title">#{ticket.id} — {ticket.title}</p>
                      <p className="ticket-card-meta">
                        {ticket.client_name && <span>User: {ticket.client_name} &bull; </span>}
                        Category: {ticket.category_name || 'N/A'}
                      </p>
                    </div>
                    <div className="resolved-card-right">
                      <p className="ticket-card-updated">Status: Resolved</p>
                      {ticket.rating_stars ? (
                        <>
                          <StarDisplay stars={ticket.rating_stars} />
                          {ticket.rating_comment && (
                            <p className="resolved-rating-comment">"{ticket.rating_comment}"</p>
                          )}
                        </>
                      ) : (
                        <p className="resolved-no-rating">No rating yet</p>
                      )}
                    </div>
                  </div>
                  <hr className="ticket-card-divider" />
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
