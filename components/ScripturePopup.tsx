
import React, { useState, useEffect, useCallback } from 'react';
import { fetchVerse } from '../services/bibleService';
import type { BibleVerse } from '../types';
import { XMarkIcon, ClipboardIcon, CheckIcon } from './IconComponents';

interface ScripturePopupProps {
  reference: string;
  onClose: () => void;
}

export const ScripturePopup: React.FC<ScripturePopupProps> = ({ reference, onClose }) => {
  const [verseData, setVerseData] = useState<{ verses: BibleVerse[]; ref: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copyButtonText, setCopyButtonText] = useState<'Copy Verse' | 'Copied!'>('Copy Verse');

  useEffect(() => {
    const loadVerse = async () => {
      if (!reference) return;
      setIsLoading(true);
      setError(null);
      setCopyButtonText('Copy Verse'); // Reset on new reference
      try {
        const data = await fetchVerse(reference);
        setVerseData({ verses: data.verses, ref: data.reference });
      } catch (err) {
        setError('Could not load scripture.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadVerse();
  }, [reference]);

  // Handle Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);
  
  const handleCopy = useCallback(async () => {
    if (!verseData || copyButtonText === 'Copied!') return;

    const textToCopy = verseData.verses.map(v => v.text).join(' ');
    const finalStringToCopy = `${textToCopy} — ${verseData.ref}`;
    
    try {
      await navigator.clipboard.writeText(finalStringToCopy);
      setCopyButtonText('Copied!');
      setTimeout(() => setCopyButtonText('Copy Verse'), 2000);
    } catch (err) {
      console.error('Failed to copy verse:', err);
    }
  }, [verseData, copyButtonText]);


  return (
    <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
        onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl transform transition-transform duration-300 scale-95 animate-scale-in flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside from closing the modal
      >
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center flex-shrink-0">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">
            {isLoading ? 'Loading...' : verseData?.ref || 'Scripture'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors rounded-full p-1">
            <XMarkIcon className="w-7 h-7" />
          </button>
        </div>
        <div className="p-6 sm:p-8 overflow-y-auto">
          {isLoading && (
            <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            </div>
          )}
          {error && <p className="text-red-500">{error}</p>}
          {!isLoading && !error && verseData && (
            <p className="text-base sm:text-lg font-serif text-gray-700 dark:text-gray-300 leading-relaxed">
              {verseData.verses.map(v => v.text).join(' ')}
            </p>
          )}
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl flex-shrink-0 flex justify-end">
            <button
                onClick={handleCopy}
                disabled={isLoading || !!error || copyButtonText === 'Copied!'}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
                {copyButtonText === 'Copy Verse' ? <ClipboardIcon className="w-5 h-5" /> : <CheckIcon className="w-5 h-5" />}
                <span>{copyButtonText}</span>
            </button>
        </div>
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }

            @keyframes scale-in {
                from { transform: scale(0.95); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
        `}</style>
      </div>
    </div>
  );
};
