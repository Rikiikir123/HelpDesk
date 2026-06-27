import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminTicketRow({ ticket, staff, onReassign }) {
  const navigate = useNavigate();

  const handleDropdownChange = (e) => {
    e.stopPropagation();
    onReassign(ticket.id, e.target.value);
  };

  return (
    <tr className="admin-ticket-row" onClick={() => navigate(`/ticket/${ticket.id}`)}>
      <td className="admin-td-muted">#{ticket.id}</td>
      <td className="admin-td-name">{ticket.title}</td>
      <td className="admin-td-muted">{ticket.user_name || '—'}</td>
      <td className="admin-td-muted">{ticket.category_name || '—'}</td>
      <td onClick={e => e.stopPropagation()}>
        <select
          className="admin-role-select"
          value={ticket.assigned_to || ''}
          onChange={handleDropdownChange}
        >
          <option value="">Unassigned</option>
          {staff.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </td>
      <td>
        <span className={`admin-status-badge admin-status-${ticket.status}`}>
          {ticket.status}
        </span>
      </td>
      <td className="admin-td-muted">
        {new Date(ticket.created_at).toLocaleDateString()}
      </td>
    </tr>
  );
}
