import React from "react";
import NoteCard from "./NoteCard";
import "./NoteList.css";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-emoji">📭</div>
        <h3 className="empty-title">No notes found</h3>
        <p className="empty-message">Start creating your first cute note! ✨</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      <div className="list-header">
        <span className="list-emoji">📚</span>
        <h2 className="list-title">Your Notes ({notes.length})</h2>
      </div>
      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default NoteList;
