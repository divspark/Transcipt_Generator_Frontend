import { useState } from 'react';
import Header from './components/Header';
import UploadPanel from './components/UploadPanel';
import PromptInput from './components/PromptInput';
import SummaryEditor from './components/SummaryEditor';
import ShareModal from './components/ShareModal';
import Toast from './components/Toast';

export interface SummaryData {
  title: string;
  executiveSummary: string[];
  actionItems: Array<{
    id: string;
    text: string;
    assignee: string;
    dueDate: string;
    completed: boolean;
  }>;
  decisions: string[];
  attendees: string[];
  timestamps: Array<{
    time: string;
    note: string;
  }>;
  tags: string[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [summaryData, setSummaryData] = useState<SummaryData | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [selectedPreset, setSelectedPreset] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

  const addToast = (type: ToastMessage['type'], message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 5000);
  };

  const generateSummary = async () => {
    if (!uploadedFile && !pastedText.trim()) return addToast('error', 'Provide transcript');

    setIsGenerating(true);

    try {
      const transcriptText = uploadedFile ? await uploadedFile.text() : pastedText;

      const res = await fetch(`${API_BASE_URL}/api/summarize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: transcriptText, instruction: customPrompt, preset: selectedPreset })
      });

      if (!res.ok) throw new Error('Failed to generate summary');

      const data = await res.json();
      console.log('Generated summary:', data);
      if (data.summary) setSummaryData(data.summary);
      addToast('success', 'Summary generated successfully!');
    } catch (err) {
      addToast('error', 'Failed to generate summary');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const clearSession = () => {
    setUploadedFile(null);
    setPastedText('');
    setCustomPrompt('');
    setSelectedPreset('');
    setSummaryData(null);
    setLastSaved(null);
    addToast('info', 'Session cleared');
  };

  const saveDraft = async () => {
    if (!summaryData) return addToast('error', 'No summary to save');

    try {
      const res = await fetch(`${API_BASE_URL}/api/save-draft`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary: summaryData })
      });

      if (!res.ok) throw new Error('Failed to save draft');

      setLastSaved(new Date());
      addToast('success', 'Draft saved successfully');
    } catch (err) {
      addToast('error', 'Failed to save draft');
      console.error(err);
    }
  };

  const shareSummary = async (emails: string[], subject: string, note: string) => {
    if (!summaryData) return addToast('error', 'No summary to share');

    try {
      const res = await fetch(`${API_BASE_URL}/api/share-summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ summary: summaryData, recipients: emails, subject, note })
      });

      if (!res.ok) throw new Error('Failed to share summary');

      addToast('success', `Summary shared with ${emails.length} recipient(s)`);
      setShowShareModal(false);
    } catch (err) {
      addToast('error', 'Failed to share summary');
      console.error(err);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    }`}>
      <div className="min-h-screen">
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          onNewSession={clearSession}
        />
        
        <main className="container mx-auto px-4 py-6">
          <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
            <div className="space-y-6">
              <UploadPanel 
                uploadedFile={uploadedFile}
                setUploadedFile={setUploadedFile}
                pastedText={pastedText}
                setPastedText={setPastedText}
                darkMode={darkMode}
              />
              
              <PromptInput
                customPrompt={customPrompt}
                setCustomPrompt={setCustomPrompt}
                selectedPreset={selectedPreset}
                setSelectedPreset={setSelectedPreset}
                onGenerate={generateSummary}
                onClear={clearSession}
                isGenerating={isGenerating}
                darkMode={darkMode}
              />
            </div>

            <div className="lg:min-h-[600px]">
              <SummaryEditor
                summaryData={summaryData}
                setSummaryData={setSummaryData}
                onShare={() => setShowShareModal(true)}
                onSave={saveDraft}
                lastSaved={lastSaved}
                isGenerating={isGenerating}
                darkMode={darkMode}
              />
            </div>
          </div>
        </main>

        {showShareModal && (
          <ShareModal
            isOpen={showShareModal}
            onClose={() => setShowShareModal(false)}
            summaryData={summaryData}
            onShare={shareSummary}
            darkMode={darkMode}
          />
        )}

        <div className="fixed top-4 right-4 z-50 space-y-2">
          {toasts.map(toast => (
            <Toast 
              id={toast.id} 
              key={toast.id} 
              type={toast.type} 
              message={toast.message}
              onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
