import type { BibleChapterResponse, BibleVerseResponse } from '../types';

const API_BASE_URL = 'https://bible-api.com/';
const TRANSLATION = 'kjv'; // Set Bible translation to King James Version

// Simple in-memory cache
const cache = new Map<string, any>();

async function fetchFromApi<T,>(endpoint: string): Promise<T> {
  if (cache.has(endpoint)) {
    return Promise.resolve(cache.get(endpoint));
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`Bible API request failed: ${response.statusText}`);
    }
    const data = await response.json();
    cache.set(endpoint, data);
    return data;
  } catch (error) {
    console.error("Error fetching from Bible API:", error);
    throw error;
  }
}

export const fetchChapter = (book: string, chapter: number): Promise<BibleChapterResponse> => {
  // Append translation parameter to the API request
  return fetchFromApi<BibleChapterResponse>(`${book} ${chapter}?translation=${TRANSLATION}`);
};

export const fetchVerse = (reference: string): Promise<BibleVerseResponse> => {
  // Append translation parameter to the API request
  return fetchFromApi<BibleVerseResponse>(`${reference}?translation=${TRANSLATION}`);
};