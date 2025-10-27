import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Note } from '../interfaces';

interface NotePageProps {
  notes: Note[];
}

const NotePage: React.FC<NotePageProps> = ({ notes }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl text-center">
        <p className="text-2xl text-red-500 dark:text-red-400 mb-6">⚠️ Note not found!</p>
        <button onClick={() => navigate('/')} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
          🏠 Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl border-2 border-purple-200 dark:border-purple-800">
      <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
        {note.title}
      </h2>
      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-6 text-lg leading-relaxed">{note.content}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-semibold"
          >
            #{tag}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between border-t-2 border-gray-200 dark:border-gray-700 pt-6">
        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
          📅 Created: {new Date(note.timestamp).toLocaleString()}
        </p>
        <button onClick={() => navigate('/')} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
          ← Back to Notes
        </button>
      </div>
    </div>
  );
};

export default NotePage;
