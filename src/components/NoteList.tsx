import React from 'react';
import { Note } from '../interfaces';
import NoteItem from './NoteItem';

interface NoteListProps {
  notes: Note[];
  deleteNote: (id: string) => void;
  setEditingNote: (note: Note) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, deleteNote, setEditingNote }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-8xl mb-4">📝</div>
        <p className="text-2xl text-gray-500 dark:text-gray-400 font-semibold">
          No notes yet. Create your first note!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} deleteNote={deleteNote} setEditingNote={setEditingNote} />
      ))}
    </div>
  );
};

export default NoteList;
