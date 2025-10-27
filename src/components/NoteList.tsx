import React from 'react';
import { Note } from '../interfaces';
import NoteItem from './NoteItem';

interface NoteListProps {
  notes: Note[];
  deleteNote: (id: string) => void;
  setEditingNote: (note: Note) => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, deleteNote, setEditingNote }) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} deleteNote={deleteNote} setEditingNote={setEditingNote} />
      ))}
    </div>
  );
};

export default NoteList;
