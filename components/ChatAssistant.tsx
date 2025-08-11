
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createChat, sendMessage } from '../services/geminiService';
import type { Chat } from '@google/genai';
import type { ChatMessage } from '../types';
import { MessageSender } from '../types';
import { SendIcon, SparklesIcon } from './IconComponents';

interface ChatAssistantProps {
  onVerseClick: (reference: string) => void;
}

const parseAndFormatMessage = (text: string, onVerseClick: (reference:string) => void) => {
    const decodedText = text
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');

    const parts = decodedText.split(/(<scripture>.*?<\/script[^>]*>)/gi);
    
    return parts.map((part, index) => {
      const match = part.match(/<scripture>(.*?)<\/script[^>]*>/i);
      
      if (match && match[1]) {
        const reference = match[1];
        return (
          <button 
            key={index} 
            onClick={() => onVerseClick(reference)}
            className="text-blue-500 hover:underline bg-blue-500/10 dark:bg-blue-400/20 px-2 py-1 rounded-md transition-colors"
          >
            {reference}
          </button>
        );
      }
      if (part) {
          return <span key={index}>{part}</span>;
      }
      return null;
    });
};

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ onVerseClick }) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChat(createChat());
    setMessages([
      { id: 'initial', sender: MessageSender.ASSISTANT, text: 'Hello! I am your study assistant. How can I help you understand the Word of God today? Feel free to ask about the Oneness of God or the plan of salvation.' }
    ]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleSend = useCallback(async () => {
    if (input.trim() === '' || !chat || isLoading) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), sender: MessageSender.USER, text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    const loadingMessageId = (Date.now() + 1).toString();
    const loadingMessage: ChatMessage = { id: loadingMessageId, sender: MessageSender.ASSISTANT, text: '', isLoading: true };
    setMessages(prev => [...prev, loadingMessage]);

    const responseText = await sendMessage(chat, input);

    const assistantMessage: ChatMessage = { id: (Date.now() + 2).toString(), sender: MessageSender.ASSISTANT, text: responseText };
    
    setMessages(prev => prev.map(msg => msg.id === loadingMessageId ? assistantMessage : msg));
    setIsLoading(false);
  }, [input, chat, isLoading]);

  return (
    <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-800 overflow-hidden">
        <header className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 flex-shrink-0 flex items-center space-x-3">
            <SparklesIcon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">My Study Assistant</h2>
                <p className="mt-1 text-sm sm:text-md text-gray-500 dark:text-gray-400">Your personal guide for deeper scriptural understanding.</p>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg) => (
                <div key={msg.id} className={`flex items-start gap-3 sm:gap-4 ${msg.sender === MessageSender.USER ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === MessageSender.ASSISTANT && (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center">
                            <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                    )}
                    <div className={`max-w-md md:max-w-xl p-3 sm:p-4 rounded-2xl ${
                        msg.sender === MessageSender.USER
                            ? 'bg-blue-600 text-white rounded-br-none'
                            : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none border border-gray-200 dark:border-gray-600'
                    }`}>
                        {msg.isLoading ? (
                           <div className="flex items-center space-x-2">
                               <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                               <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                               <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
                           </div>
                        ) : (
                           <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">{parseAndFormatMessage(msg.text, onVerseClick)}</div>
                        )}
                    </div>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2 sm:space-x-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask a question..."
                    className="flex-1 w-full bg-gray-100 dark:bg-gray-700 border-transparent rounded-lg px-4 py-3 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                />
                <button onClick={handleSend} disabled={isLoading || input.trim() === ''} className="p-3 bg-blue-600 text-white rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors">
                    <SendIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    </div>
  );
};
