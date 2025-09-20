import React from 'react';
import './NoteCard.css';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="note-card">
      <div className="note-header">
        <div className="note-title-section">
          <span className="note-emoji">📄</span>
          <h3 className="note-title">
            {note.title || "(untitled note)"}
          </h3>
        </div>
        <div className="note-actions">
          <button
            type="button"
            className="action-button edit-button"
            onClick={() => onEdit(note)}
            aria-label={`Edit note ${note.id}`}
            title="Edit this note"
          >
            <span className="button-emoji">✏️</span>
          </button>
          <button
            type="button"
            className="action-button delete-button"
            onClick={() => onDelete(note.id)}
            aria-label={`Delete note ${note.id}`}
            title="Delete this note"
          >
            <span className="button-emoji">🗑️</span>
          </button>
        </div>
      </div>

      <div className="note-meta">
        <span className="meta-item">
          <span className="meta-emoji">🕒</span>
          Created: {formatDate(note.createdAt)}
        </span>
        <span className="meta-item">
          <span className="meta-emoji">🔄</span>
          Updated: {formatDate(note.updatedAt)}
        </span>
        <span className="meta-item">
          <span className="meta-emoji">#️⃣</span>
          #{note.id}
        </span>
      </div>
      
      <div className="note-content">
        {note.content}
      </div>
    </div>
  );
};

export default NoteCard;
