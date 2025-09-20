import React from "react";
import "./ConfirmationModal.css";

const ConfirmationModal = ({ isOpen, onClose, onConfirm, note }) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm(note.id);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content confirmation-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title">
            <span className="modal-emoji">⚠️</span>
            Delete Note
          </h2>
          <button className="modal-close" onClick={onClose}>
            <span className="close-emoji">❌</span>
          </button>
        </div>

        <div className="confirmation-content">
          <div className="confirmation-icon">
            <span className="warning-emoji">💔</span>
          </div>

          <div className="confirmation-message">
            <p className="main-message">
              Are you sure you want to delete this note?
            </p>
            <p className="sub-message">This action cannot be undone.</p>

            {note && (
              <div className="note-preview">
                <div className="preview-title">
                  <span className="preview-emoji">📄</span>
                  {note.title || "(untitled note)"}
                </div>
                <div className="preview-content">
                  {note.content
                    ? note.content.length > 100
                      ? `${note.content.substring(0, 100)}...`
                      : note.content
                    : "(empty note)"}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>
            <span className="button-emoji">🚫</span>
            Cancel
          </button>
          <button type="button" className="btn-delete" onClick={handleConfirm}>
            <span className="button-emoji">🗑️</span>
            Delete Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
