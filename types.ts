
export enum AppView {
  STORY = 'STORY',
  RPS = 'RPS',
  AD_COPY = 'AD_COPY',
  EXPENSE = 'EXPENSE',
  BUSINESS_CHAT = 'BUSINESS_CHAT',
  TOUR_GUIDE = 'TOUR_GUIDE'
}

export interface StoryMood {
  theme: 'happy' | 'sad' | 'intense' | 'calm' | 'mysterious';
  bgColor: string;
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
