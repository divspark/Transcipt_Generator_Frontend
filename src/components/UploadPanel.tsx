import React, { useRef, useState } from 'react';
import { Upload, File, X } from 'lucide-react';

interface UploadPanelProps {
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
  pastedText: string;
  setPastedText: (text: string) => void;
  darkMode: boolean;
}

const UploadPanel: React.FC<UploadPanelProps> = ({
  uploadedFile,
  setUploadedFile,
  pastedText,
  setPastedText,
  darkMode
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const validFile = files.find(file => 
      file.type === 'text/plain' || 
      file.name.endsWith('.md') || 
      file.name.endsWith('.srt') ||
      file.type === 'text/markdown'
    );
    
    if (validFile) {
      setUploadedFile(validFile);
      setPastedText(''); // Clear pasted text when file is uploaded
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setPastedText(''); // Clear pasted text when file is uploaded
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-800 border border-gray-700' 
        : 'bg-white border border-gray-100'
    }`}>
      <h2 className={`text-lg font-semibold mb-4 transition-colors ${
        darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        Upload Transcript
      </h2>

      {/* File Upload Area */}
      <div className="space-y-4">
        {!uploadedFile ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 cursor-pointer hover:scale-[1.02] ${
              dragOver
                ? darkMode
                  ? 'border-blue-400 bg-blue-900/20'
                  : 'border-blue-400 bg-blue-50'
                : darkMode
                  ? 'border-gray-600 hover:border-gray-500 hover:bg-gray-700/50'
                  : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }`}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Upload file area"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                fileInputRef.current?.click();
              }
            }}
          >
            <Upload className={`w-12 h-12 mx-auto mb-4 transition-colors ${
              dragOver
                ? darkMode ? 'text-blue-400' : 'text-blue-500'
                : darkMode ? 'text-gray-400' : 'text-gray-400'
            }`} />
            <p className={`text-lg font-medium mb-2 transition-colors ${
              darkMode ? 'text-gray-200' : 'text-gray-700'
            }`}>
              Drop your transcript here
            </p>
            <p className={`text-sm transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              or <span className="text-blue-500 underline">browse files</span>
            </p>
            <p className={`text-xs mt-2 transition-colors ${
              darkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>
              Supports: .txt, .md, .srt files
            </p>
          </div>
        ) : (
          <div className={`flex items-center p-4 rounded-lg border transition-all duration-300 ${
            darkMode 
              ? 'bg-gray-700 border-gray-600' 
              : 'bg-gray-50 border-gray-200'
          }`}>
            <File className={`w-8 h-8 mr-3 transition-colors ${
              darkMode ? 'text-blue-400' : 'text-blue-500'
            }`} />
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate transition-colors ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                {uploadedFile.name}
              </p>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {formatFileSize(uploadedFile.size)}
              </p>
            </div>
            <button
              onClick={removeFile}
              className={`p-1 rounded-full transition-all duration-200 hover:scale-110 ${
                darkMode 
                  ? 'text-gray-400 hover:text-red-400 hover:bg-red-900/20' 
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              }`}
              aria-label="Remove file"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.md,.srt,text/plain,text/markdown"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="File input"
        />

        {/* Alternative Paste Area */}
        <div className="relative">
          <div className={`text-center py-2 transition-colors ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            <span className="text-sm">or</span>
          </div>
          
          <textarea
            value={pastedText}
            onChange={(e) => {
              setPastedText(e.target.value);
              if (e.target.value.trim()) {
                setUploadedFile(null); // Clear uploaded file when text is pasted
              }
            }}
            placeholder="Paste your transcript here..."
            className={`w-full h-32 p-4 rounded-lg border resize-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400 focus:bg-gray-600'
                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
            }`}
            aria-label="Paste transcript text"
          />
          
          {pastedText.length > 0 && (
            <div className={`mt-2 text-sm transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {pastedText.length.toLocaleString()} characters
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadPanel;