import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import logo from './logo.svg';
// import './App.css';
import { Note } from './interfaces';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import SearchBar from './components/SearchBar';
import Header from './components/Header';
import Modal from './components/Modal';
// Import NotePage when created
import NotePage from './pages/NotePage';

function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (editingNote) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
  }, [editingNote]);

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  const addNote = (note: Note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
    setIsModalOpen(false); // Close modal after adding
  };

  const deleteNote = (id: string) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    }
  };

  const updateNote = (updatedNote: Note) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) => (note.id === updatedNote.id ? updatedNote : note))
    );
    setEditingNote(null);
    setIsModalOpen(false); // Close modal after updating
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedAndFilteredNotes = [...filteredNotes].sort((a, b) => {
    if (sortOrder === 'newest') {
      return b.timestamp - a.timestamp;
    } else {
      return a.timestamp - b.timestamp;
    }
  });

  const openAddNoteModal = () => {
    setEditingNote(null); // Ensure no note is being edited when adding a new one
    setIsModalOpen(true);
  };

  const closeNoteModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 p-4 md:p-6">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <div className="max-w-6xl mx-auto">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <button
                    onClick={openAddNoteModal}
                    className="mb-6 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
                  >
                    <span className="text-xl">+</span>
                    Add New Note
                  </button>

                  <Modal
                    isOpen={isModalOpen}
                    onClose={closeNoteModal}
                    title={editingNote ? 'Edit Note' : 'Add New Note'}
                  >
                    <NoteForm
                      addNote={addNote}
                      editingNote={editingNote}
                      setEditingNote={setEditingNote}
                      updateNote={updateNote}
                    />
                  </Modal>

                  <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
                    <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                      className="p-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <option value="newest">Sort by Newest</option>
                      <option value="oldest">Sort by Oldest</option>
                    </select>
                  </div>
                  <NoteList notes={sortedAndFilteredNotes} deleteNote={deleteNote} setEditingNote={setEditingNote} />
                </>
              }
            />
            {/* NotePage route will go here */}
            <Route path="/note/:id" element={<NotePage notes={notes} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
