import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ClientSidebar from '../components/ClientSidebar';
import ITStaffSidebar from '../components/ITStaffSidebar';
import AdminSidebar from '../components/AdminSidebar';
import CommentBubble from '../components/CommentBubble';
import './ClientDashboard.css';
import './TicketDetail.css';

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const replyFileRef = useRef(null);

  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [replyFile, setReplyFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ratingStars, setRatingStars] = useState(0);
  const [ratingHover, setRatingHover] = useState(0);
  const [ratingComment, setRatingComment] = useState('');
  const [ratingSubmitted, setRatingSubmitted] = useState(false);

  useEffect(() => {
    fetchTicket();
  }, [id]);

  async function fetchTicket() {
    try {
      const res = await fetch(`http://88.200.63.148:30177/api/tickets/${id}`);
      const data = await res.json();
      setTicket(data.ticket);
      setComments(data.comments || []);
      setAttachments(data.attachments || []);
      if (data.ticket?.rating_stars) {
        setRatingStars(data.ticket.rating_stars);
        setRatingComment(data.ticket.rating_comment || '');
        setRatingSubmitted(true);
      }
    } catch (err) {
      console.error('Failed to fetch ticket:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleSendReply = async () => {
    if (!newComment.trim()) return;

    try {
      const res = await fetch(`http://88.200.63.148:30177/api/tickets/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id, message: newComment }),
      });

      const data = await res.json();
      if (res.ok) {
        setComments(prev => [...prev, data.comment]);
        setNewComment('');

        if (replyFile) {
          const formData = new FormData();
          formData.append('file', replyFile);
          formData.append('user_id', user.id);
          formData.append('comment_id', data.comment.id);
          const attachRes = await fetch(`http://88.200.63.148:30177/api/tickets/${id}/attachments`, {
            method: 'POST',
            body: formData,
          });
          if (attachRes.ok) {
            const attachData = await attachRes.json();
            setAttachments(prev => [...prev, attachData.attachment]);
          }
          setReplyFile(null);
        }
      }
    } catch (err) {
      console.error('Failed to send reply:', err);
    }
  };

  const handleCloseTicket = async () => {
    if (!window.confirm('Are you sure you want to close this ticket?')) return;

    try {
      const res = await fetch(`http://88.200.63.148:30177/api/tickets/${id}/close`, {
        method: 'PUT',
      });

      if (res.ok) {
        setTicket(prev => ({ ...prev, status: 'closed' }));
      }
    } catch (err) {
      console.error('Failed to close ticket:', err);
    }
  };

  const handleSubmitRating = async () => {
    if (!ratingStars) return;
    try {
      const res = await fetch(`http://88.200.63.148:30177/api/tickets/${id}/rating`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id, stars: ratingStars, comment: ratingComment }),
      });
      if (res.ok) setRatingSubmitted(true);
    } catch (err) {
      console.error('Failed to submit rating:', err);
    }
  };

  if (loading) {
    return (
      <div className="client-dashboard-wrapper">
        <Navbar home="/dashboard" />
        <div className="client-dashboard-body">
          <div className="td-loading">Loading ticket...</div>
        </div>
      </div>
    );
  }
  if (!ticket) {
    return (
      <div className="client-dashboard-wrapper">
        <Navbar home="/dashboard" />
        <div className="client-dashboard-body">
          <div className="td-loading">Ticket not found.</div>
        </div>
      </div>
    );
  }

  const isStaff = user.role === 'it_staff';
  const isAdmin = user.role === 'admin';
  const homeLink = isAdmin ? '/admin-dashboard' : isStaff ? '/it-dashboard' : '/dashboard';

  return (
    <div className="client-dashboard-wrapper">
      <Navbar home={homeLink} />
      <div className="client-dashboard-body">
        {isAdmin ? <AdminSidebar /> : isStaff ? <ITStaffSidebar /> : <ClientSidebar />}
        <main className="td-main">

          <div className="td-header">
            <div className="td-header-left">
              <h1 className="td-title">#{ticket.id} — {ticket.title}</h1>
              <span className={`td-status-badge td-status-${ticket.status}`}>
                {ticket.status}
              </span>
            </div>
            <p className="td-created">Opened {new Date(ticket.created_at).toLocaleDateString()}</p>
          </div>

          <div className="td-info-grid">
            <div className="td-info-item">
              <span className="td-info-label">Category</span>
              <span className="td-info-value">{ticket.category_name || 'N/A'}</span>
            </div>
            <div className="td-info-item">
              <span className="td-info-label">Meeting Requested</span>
              <span className="td-info-value">{ticket.meeting_requested ? 'Yes' : 'No'}</span>
            </div>
            <div className="td-info-item td-info-full">
              <span className="td-info-label">Description</span>
              <span className="td-info-value td-description">{ticket.description}</span>
            </div>
          </div>

          <div className="td-comments-section">
            <h2 className="td-section-title">Conversation</h2>
            {comments.length === 0 ? (
              <p className="td-no-comments">No messages yet. Be the first to reply.</p>
            ) : (
              <div className="td-comments-list">
                {comments.map(c => (
                  <CommentBubble
                    key={c.id}
                    comment={c}
                    isOwn={c.user_id === user.id}
                  />
                ))}
              </div>
            )}
          </div>

          {attachments.length > 0 && (
            <div className="td-attachments-section">
              <h2 className="td-section-title">Attachments</h2>
              <ul className="td-attachment-list">
                {attachments.map(a => (
                  <li key={a.id} className="td-attachment-item">
                    <a
                      href={`http://88.200.63.148:30177/uploads/${a.stored_name}`}
                      target="_blank"
                      rel="noreferrer"
                      className="td-attachment-link"
                    >
                      📎 {a.filename}
                    </a>
                    <span className="td-attachment-size">{(a.file_size / 1024).toFixed(1)} KB</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="td-reply-section">
            <h2 className="td-section-title">Reply</h2>
            <textarea
              className="td-reply-input"
              placeholder="Write your reply..."
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
            />
            <div className="td-reply-actions">
              <button className="td-send-btn" onClick={handleSendReply}>
                Send Reply
              </button>
              <button type="button" className="td-attach-btn" onClick={() => replyFileRef.current.click()}>
                Attach File
              </button>
              <input
                ref={replyFileRef}
                type="file"
                accept=".mp4,.zip,.pdf,.png,.jpg,.jpeg"
                style={{ display: 'none' }}
                onChange={e => setReplyFile(e.target.files[0] || null)}
              />
              {replyFile && (
                <span className="td-reply-file">
                  📎 {replyFile.name}
                  <button type="button" className="td-file-remove" onClick={() => setReplyFile(null)}>✕</button>
                </span>
              )}
            </div>
          </div>

          <div className="td-footer">
            <button
              className="td-close-btn"
              onClick={handleCloseTicket}
              disabled={ticket.status === 'closed'}
            >
              {ticket.status === 'closed' ? 'Ticket Closed' : 'Mark Ticket As Closed'}
            </button>
          </div>

          {isAdmin && ticket.rating_stars && (
            <div className="td-rating-section">
              <h2 className="td-section-title">Client Rating</h2>
              <div className="td-rating-done">
                <div className="td-stars-display">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className={`td-star ${s <= ticket.rating_stars ? 'td-star-filled' : ''}`}>★</span>
                  ))}
                </div>
                {ticket.rating_comment && <p className="td-rating-comment-display">"{ticket.rating_comment}"</p>}
              </div>
            </div>
          )}

          {!isStaff && !isAdmin && ticket.status === 'closed' && (
            <div className="td-rating-section">
              <h2 className="td-section-title">Rate Your Experience</h2>
              {ratingSubmitted ? (
                <div className="td-rating-done">
                  <div className="td-stars-display">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`td-star ${s <= ratingStars ? 'td-star-filled' : ''}`}>★</span>
                    ))}
                  </div>
                  {ratingComment && <p className="td-rating-comment-display">"{ratingComment}"</p>}
                  <p className="td-rating-thanks">Thank you for your feedback!</p>
                </div>
              ) : (
                <div className="td-rating-form">
                  <div className="td-stars-input">
                    {[1,2,3,4,5].map(s => (
                      <span
                        key={s}
                        className={`td-star ${s <= (ratingHover || ratingStars) ? 'td-star-filled' : ''}`}
                        onMouseEnter={() => setRatingHover(s)}
                        onMouseLeave={() => setRatingHover(0)}
                        onClick={() => setRatingStars(s)}
                      >★</span>
                    ))}
                  </div>
                  <textarea
                    className="td-rating-comment"
                    placeholder="Leave an optional comment about your experience..."
                    value={ratingComment}
                    onChange={e => setRatingComment(e.target.value)}
                  />
                  <button
                    className="td-send-btn"
                    onClick={handleSubmitRating}
                    disabled={!ratingStars}
                  >
                    Submit Rating
                  </button>
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
