/**
 * Project data structure and content
 * Requirements: 3.1 - Projects displayed in bento grid layout
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  category: string;
  link?: string;
  github?: string;
  featured: boolean;
  gridSize: 'small' | 'medium' | 'large';
}

export const projects: Project[] = [
  {
    id: 'career-counseling',
    title: 'AI-Based Career Counseling Platform',
    description: 'Full-stack AI-powered career counseling platform offering aptitude tests, personalized career recommendations, and interactive career path exploration for students with integrated Gemini API chatbot.',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80'],
    tags: ['React', 'Tailwind CSS', 'PHP', 'Python', 'SQLite', 'Gemini API'],
    category: 'ai',
    featured: true,
    gridSize: 'large'
  },
  {
    id: 'expense-tracker',
    title: 'AI Expense Splitter & Smart Expense Tracker',
    description: 'Feature-rich expense tracker with AI-powered insights, smart budgeting, OCR-based bill scanning, voice commands, and gamification elements including savings challenges and leaderboards.',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80'],
    tags: ['TypeScript', 'React', 'Vite', 'shadcn-ui', 'Tailwind CSS', 'AI APIs', 'OCR'],
    category: 'ai',
    featured: true,
    gridSize: 'large'
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection Model',
    description: 'CNN-based deepfake detection pipeline using EfficientNet achieving ~94% accuracy. Built end-to-end pipeline for video ingestion, frame extraction, model inference with Flask API and Docker deployment.',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'],
    tags: ['Python', 'TensorFlow', 'EfficientNet', 'OpenCV', 'Flask', 'Docker'],
    category: 'ai',
    featured: true,
    gridSize: 'medium'
  },
  {
    id: 'saiba-voice-assistant',
    title: 'Saiba - Voice Assistant',
    description: 'Advanced voice assistant that accesses the internet to help with homework, recipes, general queries, and calendar-related tasks using Groq, Deepgram, and Cartesia APIs.',
    thumbnail: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&q=80'],
    tags: ['Python', 'Groq API', 'Deepgram API', 'Cartesia API', 'NLP'],
    category: 'ai',
    featured: true,
    gridSize: 'medium'
  },
  {
    id: 'aideon',
    title: 'Aideon - AI Assistant',
    description: 'ChatGPT-like chatbot capable of fetching real-time information, debugging code, and acting as an interactive assistant using OpenAI API.',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'],
    tags: ['Python', 'OpenAI API', 'NLP'],
    category: 'ai',
    featured: false,
    gridSize: 'small'
  },
  {
    id: 'drunk-driver-detection',
    title: 'Drunk Driver Detection System',
    description: 'IoT-based driver alcohol detection prototype with integrated app to enhance road safety. Earned national-level recognition at Avishkaar Makeathon 2019.',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
    tags: ['IoT', 'Sensors', 'Embedded Systems', 'C', 'Mobile App'],
    category: 'iot',
    featured: false,
    gridSize: 'small'
  }
];

// Helper functions for filtering and sorting projects
export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = (): Project[] => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(projects.map(project => project.category)));
};
