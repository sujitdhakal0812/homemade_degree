export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  color: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  achievements: string[];
  imageUrl: string;
  techStack: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  review: string;
  rating: number;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'cloud' | 'data' | 'ai';
  imageUrl?: string;
  iconName: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
