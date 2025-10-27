import React, { useState, useEffect } from 'react';
import { Note } from '../interfaces';

interface NoteFormProps {
  addNote: (note: Note) => void;
  editingNote: Note | null;
  setEditingNote: (note: Note | null) => void;
  updateNote: (note: Note) => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ addNote, editingNote, setEditingNote, updateNote }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setTags(editingNote.tags);
    } else {
      setTitle('');
      setContent('');
      setTags([]);
    }
  }, [editingNote]);

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim() !== '') {
      e.preventDefault();
      setTags([...tags, e.currentTarget.value.trim()]);
      e.currentTarget.value = '';
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editingNote) {
      const updatedNote: Note = {
        ...editingNote,
        title,
        content,
        tags,
      };
      updateNote(updatedNote);
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        content,
        tags,
        timestamp: Date.now(),
      };
      addNote(newNote);
    }
    setTitle('');
    setContent('');
    setTags([]);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-8">
      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      <textarea
        placeholder="Note Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      ></textarea>
      <input
        type="text"
        placeholder="Add tags (press Enter)"
        onKeyDown={handleAddTag}
        className="w-full p-2 mb-4 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-200 dark:bg-blue-700 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-sm flex items-center"
          >
            {tag}
            <button
              type="button"
              onClick={() => handleRemoveTag(tag)}
              className="ml-1 text-blue-800 dark:text-blue-200 hover:text-blue-600 dark:hover:text-blue-400"
            >
              &times;
            </button>
          </span>
        ))}
      </div>
      <div className="flex space-x-2">
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
        >
          {editingNote ? 'Update Note' : 'Add Note'}
        </button>
        {editingNote && (
          <button
            type="button"
            onClick={() => setEditingNote(null)}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition duration-300"
          >
            Cancel Edit
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
