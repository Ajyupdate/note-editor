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
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-purple-300 dark:hover:border-purple-600 transform hover:-translate-y-1"
      onClick={handleNoteClick}
    >
      <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
        {note.title}
      </h3>
      <p className="text-gray-700 dark:text-gray-300 flex-grow mb-4 whitespace-pre-wrap line-clamp-3">{renderContent()}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-semibold"
          >
            #{tag}
          </span>
        ))}
      </div>
      <div className="flex justify-end space-x-2 mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setEditingNote(note);
          }}
          className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          ✏️ Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteNote(note.id);
          }}
          className="bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default NoteItem;
