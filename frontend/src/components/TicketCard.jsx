import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TicketCard.css';

export default function TicketCard({ ticket, extraInfo }) {
  const navigate = useNavigate();

  const formattedDate = ticket.updated_at
    ? new Date(ticket.updated_at).toLocaleDateString()
    : '—';

  return (
    <div className="ticket-card" onClick={() => navigate(`/ticket/${ticket.id}`)}>
      <div className="ticket-card-inner">
        <div className="ticket-card-avatar" />
        <div className="ticket-card-info">
          <p className="ticket-card-title">#{ticket.id} — {ticket.title}</p>
          <p className="ticket-card-meta">
            {extraInfo && <span>{extraInfo} &bull; </span>}
            Category: {ticket.category_name || 'N/A'} &bull; Status: {ticket.status}
          </p>
        </div>
        <div className="ticket-card-right">
          <p className="ticket-card-updated">Last updated: {formattedDate}</p>
        </div>
      </div>
      <hr className="ticket-card-divider" />
    </div>
  );
}
