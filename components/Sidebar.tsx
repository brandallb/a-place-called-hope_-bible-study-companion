
import React, { useState } from 'react';
import { BIBLE_BOOKS } from '../constants';
import type { View } from '../types';
import { BibleIcon, BookOpenIcon, SparklesIcon, DocumentTextIcon, MagnifyingGlassIcon, XMarkIcon } from './IconComponents';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: View;
  onSetView: (view: View) => void;
  onSelectScripture: (book: string, chapter: number) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium text-left rounded-lg transition-colors duration-150 ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentView, onSetView, onSelectScripture }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedBook, setExpandedBook] = useState<string | null>(null);

  const filteredBooks = BIBLE_BOOKS.filter(book =>
    book.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookClick = (book: string) => {
    setExpandedBook(prev => (prev === book ? null : book));
  };
  
  // A simple way to get chapter counts. In a real app, this might be more dynamic.
  const getChapterCount = (book: string): number => {
    if (book === 'Psalms') return 150;
    if (book === 'Genesis' || book === 'Isaiah') return 50;
    if (book === 'John') return 21;
    if (book === 'Acts') return 28;
    return 30; // Default approximation
  };

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-40 w-80 bg-gray-800 text-white flex flex-col
    transform transition-transform duration-300 ease-in-out
    lg:static lg:translate-x-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <aside className={sidebarClasses}>
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <div className="flex items-center space-x-4">
            <BibleIcon className="w-10 h-10 text-white flex-shrink-0" />
            <div className="flex flex-col">
                <h1 className="text-lg font-bold leading-tight text-white">A Place Called Hope</h1>
                <p className="text-sm leading-tight text-gray-300">Bible Study Companion</p>
                <a href="https://www.placecalledhope.org/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline mt-1">
                  placecalledhope.org
                </a>
            </div>
        </div>
        <button onClick={onClose} className="lg:hidden p-2 text-gray-400 hover:text-white">
            <XMarkIcon className="w-6 h-6"/>
        </button>
      </div>

      <nav className="p-4 space-y-2">
        <NavItem
          icon={<BookOpenIcon className="w-5 h-5" />}
          label="Bible Reader"
          isActive={currentView === 'bible'}
          onClick={() => onSetView('bible')}
        />
        <NavItem
          icon={<DocumentTextIcon className="w-5 h-5" />}
          label="The Oneness of God"
          isActive={currentView === 'oneness'}
          onClick={() => onSetView('oneness')}
        />
        <NavItem
          icon={<DocumentTextIcon className="w-5 h-5" />}
          label="The New Birth"
          isActive={currentView === 'new-birth'}
          onClick={() => onSetView('new-birth')}
        />
        <NavItem
          icon={<SparklesIcon className="w-5 h-5" />}
          label="My Study Assistant"
          isActive={currentView === 'chat'}
          onClick={() => onSetView('chat')}
        />
      </nav>

      <div className="flex-1 flex flex-col overflow-hidden p-4 pt-0">
        <div className="relative mb-4">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" />
            <input
                type="text"
                placeholder="Find a book..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div className="overflow-y-auto pr-2">
          <ul className="space-y-1">
            {filteredBooks.map(book => (
              <li key={book}>
                <button
                  onClick={() => handleBookClick(book)}
                  className="w-full text-left px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-150 flex justify-between items-center"
                >
                  {book}
                   <span className={`transform transition-transform duration-200 ${expandedBook === book ? 'rotate-90' : 'rotate-0'}`}>
                     &#x25B8;
                   </span>
                </button>
                {expandedBook === book && (
                  <div className="grid grid-cols-5 gap-1 p-3 bg-gray-700/50 rounded-md mt-1">
                    {Array.from({ length: getChapterCount(book) }, (_, i) => i + 1).map(chapter => (
                       <button
                         key={chapter}
                         onClick={() => onSelectScripture(book, chapter)}
                         className="flex items-center justify-center h-8 w-8 rounded-full hover:bg-blue-600 transition-colors duration-150"
                       >
                         {chapter}
                       </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};
