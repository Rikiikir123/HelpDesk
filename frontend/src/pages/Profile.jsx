import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import './ClientDashboard.css';
import './Profile.css';

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem('user'));
  const [name, setName] = useState(storedUser?.name || '');
  const [email, setEmail] = useState(storedUser?.email || '');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://88.200.63.148:30177/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: storedUser.id,
          name,
          email,
          password: password || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('Profile updated successfully');
      } else {
        alert(data.message || 'Update failed');
      }
    } catch (error) {
      alert('Error connecting to server');
      console.error(error);
    }
  };

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home="/dashboard" />
      <div className="client-dashboard-body">
        <ClientSidebar />
        <main className="profile-main">
          <div className="profile-content">
            <div className="profile-left">
              <form className="profile-form" onSubmit={handleSubmit}>
                <div className="profile-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label>E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label>Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Leave blank to keep current"
                  />
                </div>

                <button type="submit" className="profile-save-btn">
                  Save Changes
                </button>
              </form>
            </div>

           
          </div>
        </main>
      </div>
    </div>
  );
}
