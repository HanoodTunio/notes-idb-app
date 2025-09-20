import React from 'react';
import './NoteForm.css';

const NoteForm = ({ title, content, onTitleChange, onContentChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="note-form">
      <div className="form-header">
        <span className="form-emoji">✨</span>
        <h2 className="form-title">Add a New Note</h2>
      </div>
      
      <div className="form-fields">
        <input
          className="form-input"
          placeholder="Give your note a cute title..."
          value={title}
          onChange={onTitleChange}
        />
        <textarea
          className="form-textarea"
          placeholder="Write something wonderful here... 💕"
          value={content}
          onChange={onContentChange}
          rows={4}
        />
        <button type="submit" className="form-button">
          <span className="button-emoji">💫</span>
          Add Note
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
