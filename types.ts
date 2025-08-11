import type { Chat } from '@google/genai';

export type View = 'welcome' | 'bible' | 'oneness' | 'new-birth' | 'chat';

export interface BibleRef {
  book: string;
  chapter: number;
}

export interface Scripture {
  reference: string;
  summary: string;
  details: string;
}

export interface InteractiveStudyScripture {
    reference: string;
    text: string;
}

export interface StudySection {
    id: string;
    title: string;
    introduction: string;
    scriptures: InteractiveStudyScripture[];
    questions: string[];
}

export interface InteractiveStudyContent {
    title: string;
    mainIntroduction: string;
    sections: StudySection[];
}


export interface BibleVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleChapterResponse {
  reference: string;
  verses: BibleVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
  translation_note: string;
}

export interface BibleVerseResponse {
    reference: string;
    verses: BibleVerse[];
    text: string;
    translation_id: string;
    translation_name: string;
    translation_note: string;
}

export enum MessageSender {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system',
}

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  isLoading?: boolean;
}