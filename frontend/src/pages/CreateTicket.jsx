import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import './ClientDashboard.css';
import './CreateTicket.css';

export default function CreateTicket() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [specifyCategory, setSpecifyCategory] = useState('');
  const [meetingRequested, setMeetingRequested] = useState(false);
  const [contactPreference, setContactPreference] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  useEffect(() => {
    fetch('http://88.200.63.148:30177/api/tickets/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to fetch categories:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCategory) {
      alert('Please select a category');
      return;
    }

    const user = JSON.parse(localStorage.getItem('user'));

    let fullDescription = description;
    if (specifyCategory) fullDescription += `\n\nCategory note: ${specifyCategory}`;
    if (contactPreference) fullDescription += `\n\nContact preference: ${contactPreference}`;

    try {
      const response = await fetch('http://88.200.63.148:30177/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description: fullDescription,
          category_id: selectedCategory,
          meeting_requested: meetingRequested,
          user_id: user.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const ticketId = data.ticketId;

        for (const file of selectedFiles) {
          const formData = new FormData();
          formData.append('file', file);
          formData.append('user_id', user.id);
          await fetch(`http://88.200.63.148:30177/api/tickets/${ticketId}/attachments`, {
            method: 'POST',
            body: formData,
          });
        }

        alert('Ticket created successfully');
        navigate('/dashboard');
      } else {
        alert(data.message || 'Failed to create ticket');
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
        <main className="ct-main">
          <h1 className="ct-page-title">Create Ticket</h1>

          <form className="ct-form" onSubmit={handleSubmit}>
            <div className="ct-grid">
              <div className="ct-left">
                <div className="ct-field">
                  <label>Ticket title</label>
                  <input
                    type="text"
                    placeholder="e.g., Unable to reset password"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  <span className="ct-hint">Required</span>
                </div>

                <div className="ct-field">
                  <label>Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ct-right">
                <div className="ct-field">
                  <label>Category</label>
                  <div className="ct-pills">
                    {categories.map(cat => (
                      <button
                        type="button"
                        key={cat.id}
                        className={`ct-pill${selectedCategory === cat.id ? ' ct-pill-active' : ''}`}
                        onClick={() => setSelectedCategory(cat.id)}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                  <span className="ct-hint">Required</span>
                </div>

                <div className="ct-field">
                  <label>Specify Category (optional)</label>
                  <input
                    type="text"
                    value={specifyCategory}
                    onChange={(e) => setSpecifyCategory(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="ct-attachments">
              <div className="ct-attachments-left">
                <h2>Attachments</h2>
                <p>Drag & drop files here, or select files from your device.</p>
              </div>
              <div
                className="ct-upload-card"
                onClick={() => fileInputRef.current.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => {
                  e.preventDefault();
                  setSelectedFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
                }}
              >
                <div className="ct-upload-icon" />
                <div>
                  <strong>File upload area (drag & drop)</strong>
                  <p>Drop files to attach (screenshots, logs, documents).</p>
                  <div className="ct-upload-tags">
                    <span>MP4/ZIP/PDF/PNG/JPG supported</span>
                    <span>Max file size: 25MB</span>
                  </div>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".mp4,.zip,.pdf,.png,.jpg,.jpeg"
                style={{ display: 'none' }}
                onChange={e => setSelectedFiles(prev => [...prev, ...Array.from(e.target.files)])}
              />
              {selectedFiles.length > 0 && (
                <ul className="ct-file-list">
                  {selectedFiles.map((f, i) => (
                    <li key={i} className="ct-file-item">
                      <span>{f.name}</span>
                      <button
                        type="button"
                        className="ct-file-remove"
                        onClick={() => setSelectedFiles(prev => prev.filter((_, idx) => idx !== i))}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="ct-actions">
              <h2>Actions</h2>
              <p>Review the information and submit your request.</p>

              <div className="ct-actions-row">
                <div className="ct-meeting">
                  <label>Meeting request</label>
                  <div className="ct-toggle">
                    <button
                      type="button"
                      className={`ct-toggle-btn${!meetingRequested ? ' ct-toggle-active' : ''}`}
                      onClick={() => setMeetingRequested(false)}
                    >
                      No (default)
                    </button>
                    <button
                      type="button"
                      className={`ct-toggle-btn${meetingRequested ? ' ct-toggle-active' : ''}`}
                      onClick={() => setMeetingRequested(true)}
                    >
                      Yes, request a meeting
                    </button>
                  </div>
                </div>

                <div className="ct-contact">
                  <label>Contact preference detail (optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., best email/phone for follow-up"
                    value={contactPreference}
                    onChange={(e) => setContactPreference(e.target.value)}
                  />
                </div>
              </div>

              <div className="ct-buttons">
                <button type="button" className="ct-cancel-btn" onClick={() => navigate('/dashboard')}>
                  Cancel
                </button>
                <button type="submit" className="ct-submit-btn">
                  Submit Ticket
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
