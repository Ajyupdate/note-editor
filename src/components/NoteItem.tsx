import React from 'react';
import { Note } from '../interfaces';
import { useNavigate } from 'react-router-dom';

interface NoteItemProps {
  note: Note;
  deleteNote: (id: string) => void;
  setEditingNote: (note: Note) => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, deleteNote, setEditingNote }) => {
  const navigate = useNavigate();
  const MAX_PREVIEW_LENGTH = 100; // Adjust as needed

  const handleNoteClick = () => {
    navigate(`/note/${note.id}`);
  };

  const renderContent = () => {
    if (note.content.length <= MAX_PREVIEW_LENGTH) {
      return note.content;
    } else {
      return (
        <>
          {note.content.substring(0, MAX_PREVIEW_LENGTH)}...
        </>
      );
    }
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex flex-col cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={handleNoteClick}
    >
      <h3 className="text-xl font-bold mb-2">{note.title}</h3>
      <p className="text-gray-700 dark:text-gray-300 flex-grow mb-2 whitespace-pre-wrap">{renderContent()}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex justify-end space-x-2 mt-auto">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setEditingNote(note);
          }}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded-md transition duration-300"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteNote(note.id);
          }}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-md transition duration-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteItem;
