import React from 'react';
import { Sparkles, RotateCcw, ChevronDown } from 'lucide-react';

interface PromptInputProps {
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  selectedPreset: string;
  setSelectedPreset: (preset: string) => void;
  onGenerate: () => void;
  onClear: () => void;
  isGenerating: boolean;
  darkMode: boolean;
}

const presetPrompts = [
  { value: 'executive', label: 'Executive Summary', description: 'High-level overview for leadership' },
  { value: 'action-items', label: 'Action Items Focus', description: 'Emphasize tasks and assignments' },
  { value: 'decisions', label: 'Key Decisions', description: 'Highlight important decisions made' },
  { value: 'technical', label: 'Technical Details', description: 'Focus on technical discussions' },
  { value: 'customer', label: 'Customer Insights', description: 'Extract customer-related information' },
];

const PromptInput: React.FC<PromptInputProps> = ({
  customPrompt,
  setCustomPrompt,
  selectedPreset,
  setSelectedPreset,
  onGenerate,
  onClear,
  isGenerating,
  darkMode
}) => {
  return (
    <div className={`p-6 rounded-xl shadow-lg transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-gray-100'
    }`}>
      <h2 className={`text-lg font-semibold mb-4 transition-colors ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        Customize Summary
      </h2>

      <div className="space-y-4">
        {/* Preset Prompts Dropdown */}
        <div>
          <label className={`block text-sm font-medium mb-2 transition-colors ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Quick Presets
          </label>
          <div className="relative">
            <select
              value={selectedPreset}
              onChange={(e) => setSelectedPreset(e.target.value)}
              className={`w-full p-3 rounded-lg border transition-all duration-200 appearance-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-gray-200 focus:bg-gray-600'
                  : 'bg-white border-gray-300 text-gray-900 focus:bg-gray-50'
              }`}
              aria-label="Select preset prompt"
            >
              <option value="">Choose a preset...</option>
              {presetPrompts.map(preset => (
                <option key={preset.value} value={preset.value}>
                  {preset.label} - {preset.description}
                </option>
              ))}
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`} />
          </div>
        </div>

        {/* Custom Instructions */}
        <div>
          <label className={`block text-sm font-medium mb-2 transition-colors ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Custom Instructions (Optional)
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Add specific instructions for the AI summary generation..."
            className={`w-full h-24 p-3 rounded-lg border resize-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:bg-gray-600'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
            }`}
            aria-label="Custom prompt instructions"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium text-white transition-all duration-200 transform hover:scale-105 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              isGenerating
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
            } ${darkMode ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'}`}
            aria-label={isGenerating ? 'Generating summary' : 'Generate summary'}
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Summary
              </>
            )}
          </button>

          <button
            onClick={onClear}
            disabled={isGenerating}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
              darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white focus:ring-offset-gray-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 focus:ring-offset-white'
            }`}
            aria-label="Clear all inputs"
          >
            <RotateCcw className="w-5 h-5 mr-2 inline" />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptInput;