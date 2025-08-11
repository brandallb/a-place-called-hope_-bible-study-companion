
import React from 'react';
import { Bars3Icon } from './IconComponents';

const FacebookIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
);

const YouTubeIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.701V8.115l6.064 3.785-6.064 3.785z" clipRule="evenodd" />
    </svg>
);

interface HeaderProps {
    onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
    const navLinks = [
        { name: 'Home', href: 'https://www.placecalledhope.org/' },
        { name: 'About', href: 'https://www.placecalledhope.org/about' },
        { name: 'Sermons', href: 'https://www.placecalledhope.org/sermons' },
        { name: 'Give', href: 'https://www.placecalledhope.org/give' },
        { name: 'Contact', href: 'https://www.placecalledhope.org/contact' },
    ];

    return (
        <header className="bg-gray-900/80 backdrop-blur-md text-white fixed top-0 left-0 right-0 z-50 h-20 shadow-lg">
            <div className="flex justify-between items-center h-full px-4 w-full">
                
                {/* Mobile Menu Button (Hamburger) - Toggles main sidebar */}
                <div className="lg:hidden">
                    <button onClick={onToggleSidebar} className="p-2 rounded-md hover:bg-gray-700" aria-label="Open menu">
                        <Bars3Icon className="w-6 h-6" />
                    </button>
                </div>

                {/* Logo */}
                <a href="https://www.placecalledhope.org/" target="_blank" rel="noopener noreferrer" className="flex items-center lg:ml-0">
                    <div className="text-left">
                        <span className="block text-xl md:text-2xl font-bold tracking-wider">A PLACE CALLED HOPE</span>
                        <span className="block text-xs font-light tracking-widest -mt-1">MINISTRIES</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-6">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium uppercase tracking-wider hover:text-blue-400 transition-colors">
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Right side icons & button */}
                <div className="hidden lg:flex items-center space-x-4">
                    <a href="https://www.facebook.com/RacineApostolic" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-blue-400 transition-colors"><FacebookIcon className="w-5 h-5" /></a>
                    <a href="https://www.youtube.com/@ApostolicMessage" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-blue-400 transition-colors"><YouTubeIcon className="w-6 h-6" /></a>
                </div>

                 {/* Spacer for mobile to balance the logo with the hamburger icon */}
                 <div className="lg:hidden w-8" aria-hidden="true"></div>
            </div>
        </header>
    );
};
