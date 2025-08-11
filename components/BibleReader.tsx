
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchChapter } from '../services/bibleService';
import type { BibleVerse } from '../types';
import { ONENESS_VERSE_LIST, NEW_BIRTH_VERSE_LIST } from '../constants';
import { ClipboardIcon, CheckIcon } from './IconComponents';

interface BibleReaderProps {
  book: string;
  chapter: number;
  onVerseClick: (reference: string) => void;
}

/**
 * Expands a scripture reference string into an array of individual verse references.
 * Handles single verses, ranges (e.g., "3-5"), and comma-separated lists (e.g., "1, 14").
 * @param ref The scripture reference string (e.g., "John 3:3-5").
 * @returns An array of canonical verse strings (e.g., ["John 3:3", "John 3:4", "John 3:5"]).
 */
const expandReference = (ref: string): string[] => {
    const colonIndex = ref.lastIndexOf(':');
    if (colonIndex === -1) {
        console.warn(`Could not parse scripture reference (no colon): ${ref}`);
        return [ref];
    }

    const versesPart = ref.substring(colonIndex + 1);
    const bookAndChapterPart = ref.substring(0, colonIndex);

    const lastSpaceIndex = bookAndChapterPart.lastIndexOf(' ');
    if (lastSpaceIndex === -1) {
        console.warn(`Could not parse scripture reference (no space before chapter): ${ref}`);
        return [ref];
    }

    const book = bookAndChapterPart.substring(0, lastSpaceIndex);
    const chapter = bookAndChapterPart.substring(lastSpaceIndex + 1);

    if (!/^\d+$/.test(chapter)) {
        console.warn(`Could not parse chapter from reference: ${ref}`);
        return [ref];
    }

    const expandedRefs: string[] = [];
    const verseSegments = versesPart.split(',');

    for (const segment of verseSegments) {
        const trimmedSegment = segment.trim();
        if (trimmedSegment.includes('-')) {
            const [startStr, endStr] = trimmedSegment.split('-');
            const start = parseInt(startStr, 10);
            const end = parseInt(endStr, 10);
            if (!isNaN(start) && !isNaN(end)) {
                for (let i = start; i <= end; i++) {
                    expandedRefs.push(`${book} ${chapter}:${i}`);
                }
            }
        } else {
            const verseNum = parseInt(trimmedSegment, 10);
            if(!isNaN(verseNum)) {
                expandedRefs.push(`${book} ${chapter}:${verseNum}`);
            }
        }
    }

    return expandedRefs;
};


const LoadingSkeleton = () => (
    <div className="p-4 sm:p-8 animate-pulse">
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-6"></div>
        <div className="space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-4/6"></div>
        </div>
    </div>
);

const generateCombinedReference = (book: string, chapter: number, verseNumbers: number[]): string => {
    if (verseNumbers.length === 0) return '';

    const sorted = [...verseNumbers].sort((a, b) => a - b);

    let ranges: string[] = [];
    let start = sorted[0];

    for (let i = 1; i <= sorted.length; i++) {
        if (i === sorted.length || sorted[i] !== sorted[i - 1] + 1) {
            const end = sorted[i - 1];
            if (start === end) {
                ranges.push(`${start}`);
            } else {
                ranges.push(`${start}-${end}`);
            }
            if (i < sorted.length) {
                start = sorted[i];
            }
        }
    }

    return `${book} ${chapter}:${ranges.join(',')}`;
};

export const BibleReader: React.FC<BibleReaderProps> = ({ book, chapter, onVerseClick }) => {
  const [verses, setVerses] = useState<BibleVerse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVerses, setSelectedVerses] = useState<Set<number>>(new Set());
  const [copyButtonText, setCopyButtonText] = useState<'Copy' | 'Copied!'>('Copy');


  const onenessVerseSet = useMemo(() => {
    return new Set(ONENESS_VERSE_LIST.flatMap(s => expandReference(s)));
  }, []);

  const newBirthVerseSet = useMemo(() => {
    return new Set(NEW_BIRTH_VERSE_LIST.flatMap(s => expandReference(s)));
  }, []);
  
  // Clear selection when book/chapter changes
  useEffect(() => {
    setSelectedVerses(new Set());
    setCopyButtonText('Copy');
  }, [book, chapter]);

  useEffect(() => {
    const loadChapter = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchChapter(book, chapter);
        setVerses(data.verses);
      } catch (err) {
        setError('Failed to load scripture. Please check your connection and try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadChapter();
  }, [book, chapter]);

  const handleVerseSelectToggle = useCallback((verseNumber: number) => {
    setSelectedVerses(prevSelected => {
        const newSelected = new Set(prevSelected);
        if (newSelected.has(verseNumber)) {
            newSelected.delete(verseNumber);
        } else {
            newSelected.add(verseNumber);
        }
        return newSelected;
    });
  }, []);

  const handleCopySelection = useCallback(async () => {
    if (selectedVerses.size === 0) return;

    const sortedSelected = Array.from(selectedVerses).sort((a, b) => a - b);
    
    const versesToCopy = sortedSelected
        .map(num => verses.find(v => v.verse === num))
        .filter((v): v is BibleVerse => v !== undefined);

    const textToCopy = versesToCopy.map(v => `[${v.verse}] ${v.text.trim()}`).join(' ');

    const referenceString = generateCombinedReference(book, chapter, sortedSelected);

    const finalStringToCopy = `${textToCopy} — ${referenceString}`;

    try {
        await navigator.clipboard.writeText(finalStringToCopy);
        setCopyButtonText('Copied!');
        setTimeout(() => {
            setCopyButtonText('Copy');
            setSelectedVerses(new Set()); // Clear selection after copy
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
  }, [selectedVerses, verses, book, chapter]);


  if (isLoading) {
    return <div className="flex-1 overflow-y-auto"><LoadingSkeleton /></div>;
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
        <header className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 flex-shrink-0 flex justify-between items-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">{book} {chapter}</h2>
            {selectedVerses.size > 0 && (
                <button 
                    onClick={handleCopySelection}
                    className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 disabled:bg-green-600"
                    disabled={copyButtonText === 'Copied!'}
                >
                    {copyButtonText === 'Copy' ? <ClipboardIcon className="w-5 h-5" /> : <CheckIcon className="w-5 h-5" />}
                    <span className="hidden sm:inline">{copyButtonText === 'Copied!' ? 'Copied!' : `Copy ${selectedVerses.size} Verse${selectedVerses.size > 1 ? 's' : ''}`}</span>
                </button>
            )}
        </header>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-800">
            <div className="prose prose-lg dark:prose-invert max-w-none font-serif leading-loose">
                {verses.map((verse, index) => {
                    const verseRef = `${verse.book_name} ${verse.chapter}:${verse.verse}`;
                    const isSelected = selectedVerses.has(verse.verse);
                    
                    let highlightClass = '';
                    if (isSelected) {
                        highlightClass = 'bg-yellow-200 dark:bg-yellow-700/60 ring-2 ring-yellow-400 dark:ring-yellow-500';
                    } else if (onenessVerseSet.has(verseRef)) {
                        highlightClass = 'bg-blue-100 dark:bg-blue-900/40';
                    } else if (newBirthVerseSet.has(verseRef)) {
                        highlightClass = 'bg-red-100 dark:bg-red-900/40';
                    }
                    
                    return (
                        <span 
                            key={index} 
                            onClick={() => handleVerseSelectToggle(verse.verse)}
                            className={`mr-1 transition-all duration-200 rounded px-1 py-0.5 cursor-pointer ${highlightClass}`}
                        >
                            <sup 
                                className="text-blue-600 dark:text-blue-400 font-sans font-bold hover:underline" 
                                onClick={(e) => { e.stopPropagation(); onVerseClick(`${book} ${chapter}:${verse.verse}`); }}
                            >
                                {verse.verse}
                            </sup>
                            <span className="text-gray-800 dark:text-gray-300">{verse.text}</span>
                        </span>
                    );
                })}
            </div>
        </div>
    </div>
  );
};
