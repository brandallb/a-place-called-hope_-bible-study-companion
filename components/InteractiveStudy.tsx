
import React from 'react';
import type { InteractiveStudyContent } from '../types';
import { BookOpenIcon, QuestionMarkCircleIcon } from './IconComponents';

interface InteractiveStudyProps {
  studyContent: InteractiveStudyContent;
  onVerseClick: (reference: string) => void;
}

export const InteractiveStudy: React.FC<InteractiveStudyProps> = ({ studyContent, onVerseClick }) => {
  const { title, mainIntroduction, sections } = studyContent;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 flex-shrink-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">{title}</h2>
        <p className="mt-1 text-sm sm:text-md text-gray-500 dark:text-gray-400">{mainIntroduction}</p>
      </header>
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <div key={section.id} className="bg-white dark:bg-gray-800/70 p-4 sm:p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:shadow-xl hover:border-gray-300 dark:hover:border-gray-600">
                <div className="flex items-start sm:items-center mb-4">
                  <span className="flex-shrink-0 text-blue-500 font-bold text-xl bg-blue-100 dark:bg-blue-900/50 rounded-full h-10 w-10 flex items-center justify-center mr-4">{index + 1}</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">{section.title}</h3>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{section.introduction}</p>

                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center">
                    <BookOpenIcon className="w-5 h-5 mr-2 text-blue-500" />
                    Key Scriptures
                  </h4>
                  <div className="space-y-4">
                    {section.scriptures.map(s => (
                      <div key={s.reference} className="pl-4 border-l-2 border-blue-500">
                        <p className="text-gray-700 dark:text-gray-200 italic">"{s.text}"</p>
                        <button onClick={() => onVerseClick(s.reference)} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline text-sm">
                          {s.reference}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                    <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center">
                        <QuestionMarkCircleIcon className="w-5 h-5 mr-2 text-green-500" />
                        Reflection Questions
                    </h4>
                    <ul className="space-y-3 list-disc pl-5 text-gray-600 dark:text-gray-400">
                        {section.questions.map((q, qIndex) => (
                            <li key={qIndex}>{q}</li>
                        ))}
                    </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
