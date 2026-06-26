import React from 'react';

export default function UserRow({ user, onRoleChange, onDelete }) {
  return (
    <tr>
      <td className="admin-td-muted">#{user.id}</td>
      <td className="admin-td-name">{user.name}</td>
      <td className="admin-td-muted">{user.email}</td>
      <td>
        <select
          className="admin-role-select"
          value={user.role}
          onChange={e => onRoleChange(user.id, e.target.value)}
        >
          <option value="client">Client</option>
          <option value="it_staff">IT Staff</option>
          <option value="admin">Admin</option>
        </select>
      </td>
      <td className="admin-td-muted">
        {new Date(user.created_at).toLocaleDateString()}
      </td>
      <td>
        <button className="admin-delete-btn" onClick={() => onDelete(user.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}
