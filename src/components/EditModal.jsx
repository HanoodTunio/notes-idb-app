import React, { useState, useEffect } from "react";
import "./EditModal.css";

const EditModal = ({ isOpen, onClose, note, onSave }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setContent(note.content || "");
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    onSave(note.id, { title: title.trim(), content: content.trim() });
    onClose();
  };

  const handleClose = () => {
    setTitle("");
    setContent("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            <span className="modal-emoji">✏️</span>
            Edit Note
          </h2>
          <button className="modal-close" onClick={handleClose}>
            <span className="close-emoji">❌</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="edit-title" className="form-label">
              <span className="label-emoji">📝</span>
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              className="form-input"
              placeholder="Give your note a cute title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-content" className="form-label">
              <span className="label-emoji">💭</span>
              Content
            </label>
            <textarea
              id="edit-content"
              className="form-textarea"
              placeholder="Write something wonderful here... 💕"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              <span className="button-emoji">🚫</span>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              <span className="button-emoji">💾</span>
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
