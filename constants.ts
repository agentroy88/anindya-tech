
import { Note, Product, ResourceType } from './types';

export const SUBSCRIPTION_PRICE = 89;

export const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'Python Basics & DSA',
    description: 'Complete syntax guide and Data Structures for beginners.',
    type: ResourceType.PYTHON,
    isLocked: false,
    downloadUrl: '/pdfs/python-basics.pdf',
    date: '2023-10-15'
  },
  {
    id: '2',
    title: 'AI Prompt Engineering 101',
    description: 'How to talk to LLMs effectively for code generation.',
    type: ResourceType.AI,
    isLocked: false,
    downloadUrl: '/pdfs/ai-prompt-engineering.pdf',
    date: '2024-02-20'
  },
  {
    id: '3',
    title: 'Advanced SQL Masterclass',
    description: 'Mastering database queries, joins, and optimization.',
    type: ResourceType.SQL,
    isLocked: false,
    downloadUrl: '/pdfs/sql-masterclass.pdf',
    date: '2023-11-02'
  },
  {
    id: '4',
    title: 'Android App Development',
    description: 'Building modern UI with Kotlin and Compose.',
    type: ResourceType.ANDROID,
    isLocked: false,
    downloadUrl: '/pdfs/android-development.pdf',
    date: '2023-12-10'
  },
  {
    id: '5',
    title: 'Web Development Bootcamp',
    description: 'From HTML/CSS basics to React and Modern JS.',
    type: ResourceType.WEB,
    isLocked: false,
    downloadUrl: '/pdfs/web-development.pdf',
    date: '2024-01-05'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'AI Prompt Bundle (Developer Edition)',
    description: '500+ Optimized prompts for coding, debugging, and system architecture.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop',
    category: 'Prompt Bundle'
  },
  {
    id: 'p2',
    title: 'AI Prompt Bundle (Content Creator)',
    description: 'Master prompts for blogs, social media, and creative writing.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=800&auto=format&fit=crop',
    category: 'Prompt Bundle'
  },
  {
    id: 'p3',
    title: 'Android App Source Code: E-Commerce',
    description: 'Full production-ready source code for a shopping app with Admin Panel.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    category: 'Template'
  },
  {
    id: 'p4',
    title: 'Ultimate Python + SQL Notes',
    description: 'Handwritten style digital notes for interview preparation.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=800&auto=format&fit=crop',
    category: 'E-Book'
  },
  {
    id: 'p5',
    title: 'React.js Master Notes',
    description: 'From basics to Redux Toolkit. The only guide you need.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop',
    category: 'E-Book'
  }
];
