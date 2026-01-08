import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { SettingsModal } from './components/SettingsModal';
import { AboutPage } from './components/AboutPage';
import { initializeAI } from './services/aiService';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  // Load API key on mount
  useEffect(() => {
    const storedKey = localStorage.getItem('roblox_ai_api_key');
    if (storedKey) {
      setApiKey(storedKey);
      initializeAI(storedKey);
    } else {
      // Default API Key for immediate use
      const defaultKey = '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';
      localStorage.setItem('roblox_ai_api_key', defaultKey);
      setApiKey(defaultKey);
      initializeAI(defaultKey);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    localStorage.setItem('roblox_ai_api_key', key);
    setApiKey(key);
    initializeAI(key);
    setIsSettingsOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#1a1a1a] text-white font-sans overflow-hidden select-none">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 h-full relative">
        {activeTab === 'chat' && <ChatInterface />}
        {activeTab === 'about' && <AboutPage />}
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveApiKey}
        currentKey={apiKey}
      />
    </div>
  );
}

export default App;
