import React from 'react';
import { FileText, Plus, HelpCircle, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (darkMode: boolean) => void;
  onNewSession: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, setDarkMode, onNewSession }) => {
  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-sm ${
      darkMode 
        ? 'bg-gray-900/90 border-gray-700' 
        : 'bg-white/90 border-gray-200'
    }`}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-600'
          }`}>
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className={`text-xl font-bold transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              AI Meeting Notes
            </h1>
            <p className={`text-sm transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Summarize & Share
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onNewSession}
            className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 ${
              darkMode
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
            }`}
            aria-label="Start new session"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Session
          </button>

          <button
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
              darkMode
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-800'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
            aria-label="Help and support"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
              darkMode
                ? 'text-yellow-400 hover:text-yellow-300 hover:bg-gray-800'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;