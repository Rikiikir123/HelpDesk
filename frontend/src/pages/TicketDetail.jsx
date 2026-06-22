import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import './ClientDashboard.css';

export default function TicketDetail() {
  const { id } = useParams();

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/dashboard" />
      <div className="client-dashboard-body">
        <ClientSidebar />
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">Ticket #{id}</h1>
          <p style={{ color: '#6b7280' }}>Ticket detail coming soon.</p>
        </main>
      </div>
    </div>
  );
}
