import React, { useState } from 'react';
import { Share2, Save, Undo, Redo, Type, Calendar, Plus, X, Check, Clock } from 'lucide-react';
import type { SummaryData } from '../App';

interface SummaryEditorProps {
  summaryData: SummaryData | null;
  setSummaryData: (data: SummaryData | null) => void;
  onShare: () => void;
  onSave: () => void;
  lastSaved: Date | null;
  isGenerating: boolean;
  darkMode: boolean;
}

const SummaryEditor: React.FC<SummaryEditorProps> = ({
  summaryData,
  setSummaryData,
  onShare,
  onSave,
  lastSaved,
  isGenerating,
  darkMode
}) => {
  const [newTag, setNewTag] = useState('');
  const [wordCount, setWordCount] = useState(0);

  const updateSummaryData = (updates: Partial<SummaryData>) => {
    if (summaryData) {
      setSummaryData({ ...summaryData, ...updates });
    }
  };

  const addTag = () => {
    if (newTag.trim() && summaryData && !summaryData.tags.includes(newTag.trim())) {
      updateSummaryData({
        tags: [...summaryData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    if (summaryData) {
      updateSummaryData({
        tags: summaryData.tags.filter(tag => tag !== tagToRemove)
      });
    }
  };

  const toggleActionItem = (id: string) => {
    if (summaryData) {
      updateSummaryData({
        actionItems: summaryData.actionItems.map(item =>
          item.id === id ? { ...item, completed: !item.completed } : item
        )
      });
    }
  };

  const updateActionItem = (id: string, field: string, value: string) => {
    if (summaryData) {
      updateSummaryData({
        actionItems: summaryData.actionItems.map(item =>
          item.id === id ? { ...item, [field]: value } : item
        )
      });
    }
  };

  if (isGenerating) {
    return (
      <div className={`h-full p-6 rounded-xl shadow-lg transition-all duration-300 ${
        darkMode 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-gray-100'
      }`}>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4" />
            <p className={`text-lg font-medium transition-colors ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              Generating your summary...
            </p>
            <p className={`text-sm transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              This may take a few moments
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!summaryData) {
    return (
      <div className={`h-full p-6 rounded-xl shadow-lg transition-all duration-300 ${
        darkMode 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white border border-gray-100'
      }`}>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Type className={`w-16 h-16 mx-auto mb-4 transition-colors ${
              darkMode ? 'text-gray-600' : 'text-gray-300'
            }`} />
            <p className={`text-lg font-medium transition-colors ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              No summary generated yet
            </p>
            <p className={`text-sm transition-colors ${
              darkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>
              Upload a transcript and generate a summary to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full p-6 rounded-xl shadow-lg transition-all duration-300 animate-fade-in ${
      darkMode 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-gray-100'
    }`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <button
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
              darkMode 
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
            aria-label="Undo"
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
              darkMode 
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
            aria-label="Redo"
          >
            <Redo className="w-4 h-4" />
          </button>
          <div className={`text-sm transition-colors ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {wordCount} words
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onSave}
            className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 ${
              darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            aria-label="Save draft"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </button>
          <button
            onClick={onShare}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Share summary"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </button>
        </div>
      </div>

      {lastSaved && (
        <div className={`mb-4 text-sm transition-colors ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Last saved at {lastSaved.toLocaleTimeString()}
        </div>
      )}

      {/* Summary Content */}
      <div className="space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
        {/* Title */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h2
            contentEditable
            suppressContentEditableWarning
            className={`text-2xl font-bold outline-none transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            onBlur={(e) => updateSummaryData({ title: e.target.textContent || '' })}
          >
            {summaryData.title}
          </h2>
        </div>

        {/* Executive Summary */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Executive Summary
          </h3>
          <ul className="space-y-2">
            {summaryData.executiveSummary.map((item, index) => (
              <li
                key={index}
                contentEditable
                suppressContentEditableWarning
                className={`outline-none transition-colors ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
                onBlur={(e) => {
                  const newSummary = [...summaryData.executiveSummary];
                  newSummary[index] = e.target.textContent || '';
                  updateSummaryData({ executiveSummary: newSummary });
                }}
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Items */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Action Items
          </h3>
          <div className="space-y-3">
            {summaryData.actionItems.map((item) => (
              <div key={item.id} className="flex items-start space-x-3">
                <button
                  onClick={() => toggleActionItem(item.id)}
                  className={`mt-1 p-1 rounded transition-all duration-200 hover:scale-110 ${
                    item.completed
                      ? 'bg-green-500 text-white'
                      : darkMode
                        ? 'bg-gray-600 text-gray-400 hover:bg-gray-500'
                        : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                  aria-label={item.completed ? 'Mark as incomplete' : 'Mark as complete'}
                >
                  <Check className="w-4 h-4" />
                </button>
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => updateActionItem(item.id, 'text', e.target.value)}
                    className={`w-full bg-transparent outline-none font-medium transition-colors ${
                      item.completed
                        ? darkMode ? 'text-gray-500 line-through' : 'text-gray-400 line-through'
                        : darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}
                  />
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <span className={`transition-colors ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        Assignee:
                      </span>
                      <input
                        type="text"
                        value={item.assignee}
                        onChange={(e) => updateActionItem(item.id, 'assignee', e.target.value)}
                        className={`bg-transparent outline-none transition-colors ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}
                        placeholder="Unassigned"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className={`w-4 h-4 transition-colors ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`} />
                      <input
                        type="date"
                        value={item.dueDate}
                        onChange={(e) => updateActionItem(item.id, 'dueDate', e.target.value)}
                        className={`bg-transparent outline-none transition-colors ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Decisions */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Key Decisions
          </h3>
          <ul className="space-y-2">
            {summaryData.decisions.map((decision, index) => (
              <li
                key={index}
                contentEditable
                suppressContentEditableWarning
                className={`outline-none transition-colors ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}
                onBlur={(e) => {
                  const newDecisions = [...summaryData.decisions];
                  newDecisions[index] = e.target.textContent || '';
                  updateSummaryData({ decisions: newDecisions });
                }}
              >
                • {decision}
              </li>
            ))}
          </ul>
        </div>

        {/* Attendees */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Attendees
          </h3>
          <div className="flex flex-wrap gap-2">
            {summaryData.attendees.map((attendee, index) => (
              <span
                key={index}
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                  darkMode
                    ? 'bg-blue-900/30 text-blue-300 border border-blue-700'
                    : 'bg-blue-100 text-blue-800 border border-blue-200'
                }`}
              >
                {attendee}
              </span>
            ))}
          </div>
        </div>

        {/* Timestamps */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Key Timestamps
          </h3>
          <div className="space-y-3">
            {summaryData.timestamps.map((timestamp, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`flex items-center space-x-1 text-sm font-mono transition-colors ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  <Clock className="w-4 h-4" />
                  {timestamp.time}
                </div>
                <p
                  contentEditable
                  suppressContentEditableWarning
                  className={`flex-1 outline-none transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                  onBlur={(e) => {
                    const newTimestamps = [...summaryData.timestamps];
                    newTimestamps[index].note = e.target.textContent || '';
                    updateSummaryData({ timestamps: newTimestamps });
                  }}
                >
                  {timestamp.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className={`p-4 rounded-lg border transition-all duration-300 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className={`text-lg font-semibold mb-3 transition-colors ${
            darkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Tags & Keywords
          </h3>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {summaryData.tags.map((tag) => (
                <span
                  key={tag}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
                    darkMode
                      ? 'bg-gray-600 text-gray-200 border border-gray-500'
                      : 'bg-gray-200 text-gray-700 border border-gray-300'
                  }`}
                >
                  #{tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className={`ml-2 hover:text-red-500 transition-colors ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}
                    aria-label={`Remove ${tag} tag`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addTag();
                  }
                }}
                placeholder="Add new tag..."
                className={`px-3 py-2 rounded-lg border text-sm transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  darkMode
                    ? 'bg-gray-600 border-gray-500 text-gray-200 placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
              <button
                onClick={addTag}
                className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
                  darkMode
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                aria-label="Add tag"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryEditor;