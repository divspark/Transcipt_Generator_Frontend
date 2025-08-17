import React, { useState } from 'react';
import { X, Mail, Send, User } from 'lucide-react';
import type { SummaryData } from '../App';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  summaryData: SummaryData | null;
  onShare: (emails: string[], subject: string, note: string) => void;
  darkMode: boolean;
}

const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  summaryData,
  onShare,
  darkMode
}) => {
  const [emails, setEmails] = useState<string[]>([]);
  const [currentEmail, setCurrentEmail] = useState('');
  const [subject, setSubject] = useState(summaryData?.title || 'Meeting Summary');
  const [note, setNote] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const addEmail = () => {
    const email = currentEmail.trim().toLowerCase();
    
    if (!email) return;
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    
    if (emails.includes(email)) {
      setEmailError('Email already added');
      return;
    }

    setEmails(prev => [...prev, email]);
    setCurrentEmail('');
    setEmailError('');
  };

  const removeEmail = (emailToRemove: string) => {
    setEmails(prev => prev.filter(email => email !== emailToRemove));
  };

  const handleEmailInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addEmail();
    }
  };

  const handleShare = async () => {
    if (emails.length === 0) {
      setEmailError('Please add at least one email address');
      return;
    }

    setIsSharing(true);
    try {
      await onShare(emails, subject, note);
      onClose();
    } catch (error) {
      console.error('Share failed:', error);
    } finally {
      setIsSharing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className={`w-full max-w-md rounded-xl shadow-2xl transition-all duration-300 transform scale-100 ${
        darkMode 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-gray-100'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b transition-colors ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <h2 className={`text-xl font-semibold flex items-center transition-colors ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <Mail className="w-5 h-5 mr-2" />
            Share Summary
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
              darkMode 
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Email Recipients */}
          <div>
            <label className={`block text-sm font-medium mb-2 transition-colors ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Email Recipients
            </label>
            
            {/* Email Chips */}
            {emails.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {emails.map((email) => (
                  <span
                    key={email}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                      darkMode
                        ? 'bg-blue-900/30 text-blue-300 border border-blue-700'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}
                  >
                    <User className="w-3 h-3 mr-1" />
                    {email}
                    <button
                      onClick={() => removeEmail(email)}
                      className={`ml-2 hover:text-red-500 transition-colors ${
                        darkMode ? 'text-blue-400' : 'text-blue-600'
                      }`}
                      aria-label={`Remove ${email}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Email Input */}
            <div className="flex">
              <input
                type="email"
                value={currentEmail}
                onChange={(e) => {
                  setCurrentEmail(e.target.value);
                  setEmailError('');
                }}
                onKeyPress={handleEmailInputKeyPress}
                placeholder="Enter email address"
                className={`flex-1 px-3 py-2 rounded-l-lg border-r-0 border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  emailError
                    ? darkMode 
                      ? 'border-red-500 bg-gray-700 text-gray-200'
                      : 'border-red-500 bg-red-50 text-gray-900'
                    : darkMode
                      ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:bg-gray-600'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                }`}
              />
              <button
                onClick={addEmail}
                disabled={!currentEmail.trim()}
                className={`px-4 py-2 rounded-r-lg border-l-0 border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                  emailError
                    ? 'border-red-500 bg-red-500 text-white hover:bg-red-600'
                    : 'border-blue-500 bg-blue-500 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                } ${darkMode ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'}`}
                aria-label="Add email"
              >
                Add
              </button>
            </div>
            
            {emailError && (
              <p className="mt-1 text-sm text-red-500">{emailError}</p>
            )}
            
            <p className={`mt-1 text-xs transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Press Enter or comma to add multiple emails
            </p>
          </div>

          {/* Subject */}
          <div>
            <label className={`block text-sm font-medium mb-2 transition-colors ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:bg-gray-600'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
              }`}
              placeholder="Email subject line"
            />
          </div>

          {/* Optional Note */}
          <div>
            <label className={`block text-sm font-medium mb-2 transition-colors ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Optional Note
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className={`w-full px-3 py-2 rounded-lg border resize-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:bg-gray-600'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
              }`}
              placeholder="Add a personal message (optional)"
            />
          </div>
        </div>

        {/* Footer */}
        <div className={`flex justify-end space-x-3 p-6 border-t transition-colors ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <button
            onClick={onClose}
            disabled={isSharing}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleShare}
            disabled={isSharing || emails.length === 0}
            className={`inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              darkMode ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'
            }`}
          >
            {isSharing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Send Summary
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;