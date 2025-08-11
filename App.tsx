
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BibleReader } from './components/BibleReader';
import { InteractiveStudy } from './components/InteractiveStudy';
import { ChatAssistant } from './components/ChatAssistant';
import { ScripturePopup } from './components/ScripturePopup';
import { ONENESS_STUDY, NEW_BIRTH_STUDY } from './constants';
import type { View, BibleRef } from './types';
import { WelcomeScreen } from './components/WelcomeScreen';

export default function App() {
  const [view, setView] = useState<View>('welcome');
  const [bibleRef, setBibleRef] = useState<BibleRef>({ book: 'John', chapter: 1 });
  const [popupScripture, setPopupScripture] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCloseSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setIsSidebarOpen(prevState => !prevState);
  }, []);

  const handleSetView = useCallback((newView: View) => {
    setView(newView);
    handleCloseSidebar();
  }, [handleCloseSidebar]);

  const handleSelectScripture = useCallback((book: string, chapter: number) => {
    setBibleRef({ book, chapter });
    setView('bible');
    handleCloseSidebar();
  }, [handleCloseSidebar]);

  const handleShowScripturePopup = useCallback((reference: string) => {
    setPopupScripture(reference);
  }, []);

  const renderMainContent = () => {
    switch (view) {
      case 'bible':
        return <BibleReader book={bibleRef.book} chapter={bibleRef.chapter} onVerseClick={handleShowScripturePopup} />;
      case 'oneness':
        return <InteractiveStudy studyContent={ONENESS_STUDY} onVerseClick={handleShowScripturePopup} />;
      case 'new-birth':
        return <InteractiveStudy studyContent={NEW_BIRTH_STUDY} onVerseClick={handleShowScripturePopup} />;
      case 'chat':
        return <ChatAssistant onVerseClick={handleShowScripturePopup} />;
      case 'welcome':
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col">
      <Header onToggleSidebar={handleToggleSidebar} />
      <div className="flex flex-1 pt-20 overflow-hidden"> {/* pt-20 for h-20 header */}
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={handleCloseSidebar}
          currentView={view} 
          onSetView={handleSetView} 
          onSelectScripture={handleSelectScripture} 
        />
        <main className="flex-1 flex flex-col overflow-hidden">
          {renderMainContent()}
        </main>
        {popupScripture && (
          <ScripturePopup 
            reference={popupScripture} 
            onClose={() => setPopupScripture(null)} 
          />
        )}
        {isSidebarOpen && (
          <div 
            onClick={handleCloseSidebar} 
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            aria-hidden="true"
          ></div>
        )}
      </div>
    </div>
  );
}
