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
      <div className="text-center text-red-500 dark:text-red-400 mt-8">
        <p>Note not found!</p>
        <button onClick={() => navigate('/')} className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300">
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-3xl font-bold mb-4">{note.title}</h2>
      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-4">{note.content}</p>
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
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Created: {new Date(note.timestamp).toLocaleString()}
      </p>
      <button onClick={() => navigate('/')} className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300">
        Back to Notes
      </button>
    </div>
  );
};

export default NotePage;
