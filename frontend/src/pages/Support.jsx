import React from 'react';
import Navbar from '../components/Navbar';
import './Support.css';

export default function Support() {
  const stored = localStorage.getItem('user');
  const user = stored ? JSON.parse(stored) : null;

  let homeLink = '/login';
  if (user?.role === 'it_staff') homeLink = '/it-dashboard';
  else if (user?.role === 'admin') homeLink = '/admin-dashboard';
  else if (user?.role === 'client') homeLink = '/dashboard';

  return (
    <div className="support-wrapper">
      <Navbar home={homeLink} />
      <main className="support-main">
        <div className="support-card">
          <span className="support-emoji">🌴</span>
          <h1 className="support-title">Support Unavailable</h1>
          <p className="support-body">
            We regret to inform you that our entire support department has relocated — temporarily — to a beachside resort in Cancún, Mexico, where they are conducting critical "stress-recovery research" and are unreachable by phone, email, or carrier pigeon.
          </p>
          <p className="support-body">
            They assure us they will return fully recharged and ready to help. Eventually.
          </p>
          <p className="support-hint">
            In the meantime, please submit a ticket through the dashboard and one of our <em>non-vacationing</em> IT staff members will get back to you.
          </p>
        </div>
      </main>
    </div>
  );
}
