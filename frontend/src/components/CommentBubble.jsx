import React from 'react';
import './CommentBubble.css';

export default function CommentBubble({ comment, isOwn }) {
  const date = new Date(comment.created_at).toLocaleString();

  return (
    <div className={`bubble-wrapper ${isOwn ? 'bubble-own' : 'bubble-other'}`}>
      <div className="bubble-avatar" />
      <div className="bubble-body">
        <div className="bubble-meta">
          <span className="bubble-name">{comment.user_name}</span>
          <span className="bubble-role">{comment.user_role === 'it_staff' ? 'IT Staff' : 'Client'}</span>
          <span className="bubble-date">{date}</span>
        </div>
        <div className={`bubble-message ${isOwn ? 'bubble-message-own' : 'bubble-message-other'}`}>
          {comment.message}
        </div>
      </div>
    </div>
  );
}
