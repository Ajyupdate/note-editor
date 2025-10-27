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
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-4 mb-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none transition-all duration-300"
      />
      <textarea
        placeholder="Note Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        className="w-full p-4 mb-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none transition-all duration-300 resize-none"
      ></textarea>
      <input
        type="text"
        placeholder="Add tags (press Enter)"
        onKeyDown={handleAddTag}
        className="w-full p-4 mb-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none transition-all duration-300"
      />
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 px-3 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
          >
            #{tag}
            <button
              type="button"
              onClick={() => handleRemoveTag(tag)}
              className="text-blue-800 dark:text-blue-200 hover:text-red-500 dark:hover:text-red-400 transition-colors text-lg leading-none"
            >
              &times;
            </button>
          </span>
        ))}
      </div>
      <div className="flex space-x-3">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {editingNote ? '✨ Update Note' : '✨ Add Note'}
        </button>
        {editingNote && (
          <button
            type="button"
            onClick={() => setEditingNote(null)}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
