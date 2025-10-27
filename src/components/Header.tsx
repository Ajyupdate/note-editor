import React from 'react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="mb-8 py-6 px-6 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 dark:from-blue-700 dark:via-purple-700 dark:to-pink-700 shadow-lg backdrop-blur-sm">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg flex items-center gap-3">
          <span className="text-5xl">📝</span>
          Note Taker
        </h1>
        <button
          onClick={toggleDarkMode}
          className="bg-white/20 dark:bg-gray-900/30 backdrop-blur-md text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:bg-white/30 hover:scale-105 shadow-lg border border-white/30"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
    </header>
  );
};

export default Header;
