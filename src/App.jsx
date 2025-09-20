// src/App.jsx
import { useEffect, useState } from "react";
import { addNote, listNotesNewestFirst, updateNote, deleteNote } from "./db/db";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import EditModal from "./components/EditModal";
import ConfirmationModal from "./components/ConfirmationModal";
import "./App.css";

export default function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    const all = await listNotesNewestFirst();
    setNotes(all);
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    await addNote({ title, content });
    setTitle("");
    setContent("");
    await load();
  }

  function handleDeleteClick(note) {
    setSelectedNote(note);
    setConfirmationModalOpen(true);
  }

  async function handleDeleteConfirm(id) {
    await deleteNote(id);
    await load();
  }

  function handleEditClick(note) {
    setSelectedNote(note);
    setEditModalOpen(true);
  }

  async function handleEditSave(id, updatedData) {
    await updateNote(id, updatedData);
    await load();
  }

  function closeModals() {
    setEditModalOpen(false);
    setConfirmationModalOpen(false);
    setSelectedNote(null);
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <NoteForm
          title={title}
          content={content}
          onTitleChange={(e) => setTitle(e.target.value)}
          onContentChange={(e) => setContent(e.target.value)}
          onSubmit={handleAdd}
        />

        <NoteList
          notes={notes}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </main>

      <EditModal
        isOpen={editModalOpen}
        onClose={closeModals}
        note={selectedNote}
        onSave={handleEditSave}
      />

      <ConfirmationModal
        isOpen={confirmationModalOpen}
        onClose={closeModals}
        onConfirm={handleDeleteConfirm}
        note={selectedNote}
      />
    </div>
  );
}
