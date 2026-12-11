import React, { useState, useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState(true);
  const [noteText, setNoteText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("memowise-notes")) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.body.className = theme ? "light" : "dark";
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("memowise-notes", JSON.stringify(notes));
  }, [notes]);

  function toggleTheme() {
    setTheme((prev) => !prev);
  }

  function handleInput(e) {
    const text = e.target.value;
    setNoteText(text);
    setCount(text.length);
  }

  function addNote(e) {
    e.preventDefault();
    const text = noteText.trim();

    if (!text) return;

    setNotes((currentNotes) => [
      { id: crypto.randomUUID(), text },
      ...currentNotes,
    ]);
    setNoteText("");
    setCount(0);
  }

  function deleteNote(id) {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== id),
    );
  }

  function startEditing(note) {
    setEditingId(note.id);
    setEditingText(note.text);
  }

  function saveEdit(id) {
    const text = editingText.trim();

    if (!text) return;

    setNotes((currentNotes) =>
      currentNotes.map((note) => (note.id === id ? { ...note, text } : note)),
    );
    setEditingId(null);
    setEditingText("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingText("");
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <div className="brand">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
              />
            </svg>
            <div>
              <h1>MemoWise</h1>
              <p>Capture what matters.</p>
            </div>
          </div>
          <button
            id="theme-toggle"
            title="Toggle Theme"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
          >
            {theme ? "🌞" : "🌙"}
          </button>
        </header>
        <main>
          <form id="note-form" className="composer" onSubmit={addNote}>
            <textarea
              id="note-input"
              maxLength="500"
              placeholder="Write something smart..."
              value={noteText}
              onChange={handleInput}
            ></textarea>
            <div className="form-footer">
              <span id="char-count">{count} / 500</span>
              <button className="primary-button" type="submit">
                <span aria-hidden="true">＋</span> Add note
              </button>
            </div>
          </form>

          <div className="notes-heading">
            <h2>Your notes</h2>
            <span>{notes.length} {notes.length === 1 ? "note" : "notes"}</span>
          </div>

          <div id="notes-list">
            {notes.length === 0 && (
              <div className="empty-state">
                <span aria-hidden="true">✦</span>
                <h3>No notes yet</h3>
                <p>Your first smart thought will appear here.</p>
              </div>
            )}
            {notes.map((note) => (
              <article className="note" key={note.id}>
                {editingId === note.id ? (
                  <div className="edit-form">
                    <textarea
                      aria-label="Edit note"
                      maxLength="500"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                    />
                    <div className="note-actions">
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                      <button
                        className="primary-button"
                        type="button"
                        onClick={() => saveEdit(note.id)}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p>{note.text}</p>
                    <div className="note-actions">
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={() => startEditing(note)}
                      >
                        Edit
                      </button>
                      <button
                        className="danger-button"
                        type="button"
                        onClick={() => deleteNote(note.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
