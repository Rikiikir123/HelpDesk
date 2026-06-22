import React, { useState, useEffect } from 'react';
import './ClientDashboard.css';

import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import TicketCard from '../components/TicketCard';

export default function ClientDashboard() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return;

    fetch(`http://88.200.63.148:30177/api/tickets?user_id=${user.id}`)
      .then(res => res.json())
      .then(data => setTickets(data))
      .catch(err => console.error('Failed to fetch tickets:', err));
  }, []);

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/dashboard" />

      <div className="client-dashboard-body">
        <ClientSidebar />

        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">Recent Tickets</h1>

          {tickets.length === 0 ? (
            <p className="client-no-tickets">You have no tickets yet.</p>
          ) : (
            <div className="client-ticket-list">
              {tickets.map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
