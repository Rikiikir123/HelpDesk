import React from 'react';
import './ClientDashboard.css';

import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import empty_state from '../assets/empty.jpg'; 

export default function ClientDashboard() {
  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/dashboard" />

      <div className="client-dashboard-body">
        <ClientSidebar/>
        
        <main className="client-dashboard-main">
          <h1 className="client-dashboard-title">Recent Tickets</h1>
          
          <div className="client-empty-state-wrapper">
            <img 
              src={empty_state} 
              alt="No tickets found" 
              className="client-empty-state-img" 
            />
          </div>
        </main>
      </div>
    </div>
  );
}