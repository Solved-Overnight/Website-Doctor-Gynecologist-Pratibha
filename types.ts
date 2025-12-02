import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FAQItem {
  id: string;
  question: string;
  answer?: string;
  status: 'answered' | 'pending';
  asker: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export enum Language {
  ENGLISH = "English",
  ARABIC = "Arabic",
  HINDI = "Hindi",
  MALAYALAM = "Malayalam",
  TAMIL = "Tamil",
  KANNADA = "Kannada",
  TELUGU = "Telugu"
}