
import React from 'react';
import { BibleIcon } from './IconComponents';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-800">
      <div className="text-center max-w-2xl mx-auto">
        <BibleIcon className="w-20 h-20 sm:w-24 sm:h-24 text-blue-600 dark:text-blue-400 mx-auto mb-6" />
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-2">
          A Place Called Hope
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Bible Study Companion
        </p>
        <blockquote className="space-y-4 border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic text-left">
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
              "Hear, O Israel: The LORD our God is one LORD." <span className="text-gray-500 dark:text-gray-400 not-italic">- Deuteronomy 6:4</span>
            </p>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
              "Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost." <span className="text-gray-500 dark:text-gray-400 not-italic">- Acts 2:38</span>
            </p>
        </blockquote>
        <div className="mt-8 text-gray-500 dark:text-gray-500 space-y-2">
          <p>
            Use the menu on the left to begin your study. This tool is provided by <a href="https://www.placecalledhope.org/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">A Place Called Hope</a>.
          </p>
        </div>
      </div>
    </div>
  );
};
