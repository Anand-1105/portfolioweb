/**
 * Skills data structure and content
 * Requirements: 1.1 - Scroll-triggered animations for skills section
 */

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 0-100
  icon?: string;
}

export const skills: Skill[] = [
  // Frontend Development
  {
    id: 'skill-1',
    name: 'React',
    category: 'Frontend',
    level: 95,
    icon: 'react'
  },
  {
    id: 'skill-2',
    name: 'TypeScript',
    category: 'Frontend',
    level: 90,
    icon: 'typescript'
  },
  {
    id: 'skill-3',
    name: 'Next.js',
    category: 'Frontend',
    level: 88,
    icon: 'nextjs'
  },
  {
    id: 'skill-4',
    name: 'Vue.js',
    category: 'Frontend',
    level: 75,
    icon: 'vue'
  },
  {
    id: 'skill-5',
    name: 'HTML/CSS',
    category: 'Frontend',
    level: 98,
    icon: 'html5'
  },
  {
    id: 'skill-6',
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 92,
    icon: 'tailwind'
  },
  // Backend Development
  {
    id: 'skill-7',
    name: 'Node.js',
    category: 'Backend',
    level: 90,
    icon: 'nodejs'
  },
  {
    id: 'skill-8',
    name: 'Python',
    category: 'Backend',
    level: 85,
    icon: 'python'
  },
  {
    id: 'skill-9',
    name: 'Express.js',
    category: 'Backend',
    level: 88,
    icon: 'express'
  },
  {
    id: 'skill-10',
    name: 'GraphQL',
    category: 'Backend',
    level: 82,
    icon: 'graphql'
  },
  {
    id: 'skill-11',
    name: 'REST APIs',
    category: 'Backend',
    level: 95,
    icon: 'api'
  },
  // Database
  {
    id: 'skill-12',
    name: 'PostgreSQL',
    category: 'Database',
    level: 85,
    icon: 'postgresql'
  },
  {
    id: 'skill-13',
    name: 'MongoDB',
    category: 'Database',
    level: 88,
    icon: 'mongodb'
  },
  {
    id: 'skill-14',
    name: 'Redis',
    category: 'Database',
    level: 78,
    icon: 'redis'
  },
  {
    id: 'skill-15',
    name: 'Prisma',
    category: 'Database',
    level: 80,
    icon: 'prisma'
  },
  // DevOps & Tools
  {
    id: 'skill-16',
    name: 'Git',
    category: 'DevOps',
    level: 95,
    icon: 'git'
  },
  {
    id: 'skill-17',
    name: 'Docker',
    category: 'DevOps',
    level: 82,
    icon: 'docker'
  },
  {
    id: 'skill-18',
    name: 'AWS',
    category: 'DevOps',
    level: 78,
    icon: 'aws'
  },
  {
    id: 'skill-19',
    name: 'CI/CD',
    category: 'DevOps',
    level: 85,
    icon: 'cicd'
  },
  {
    id: 'skill-20',
    name: 'Kubernetes',
    category: 'DevOps',
    level: 70,
    icon: 'kubernetes'
  },
  // Design & Animation
  {
    id: 'skill-21',
    name: 'GSAP',
    category: 'Animation',
    level: 90,
    icon: 'gsap'
  },
  {
    id: 'skill-22',
    name: 'Three.js',
    category: 'Animation',
    level: 85,
    icon: 'threejs'
  },
  {
    id: 'skill-23',
    name: 'Framer Motion',
    category: 'Animation',
    level: 88,
    icon: 'framer'
  },
  {
    id: 'skill-24',
    name: 'Figma',
    category: 'Design',
    level: 80,
    icon: 'figma'
  },
  {
    id: 'skill-25',
    name: 'UI/UX Design',
    category: 'Design',
    level: 82,
    icon: 'design'
  }
];

// Helper functions for skills data
export const getSkillsByCategory = (category: string): Skill[] => {
  return skills.filter(skill => skill.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(skills.map(skill => skill.category)));
};

export const getSkillById = (id: string): Skill | undefined => {
  return skills.find(skill => skill.id === id);
};

export const getTopSkills = (count: number = 10): Skill[] => {
  return [...skills]
    .sort((a, b) => b.level - a.level)
    .slice(0, count);
};

export const getSkillsByLevel = (minLevel: number): Skill[] => {
  return skills.filter(skill => skill.level >= minLevel);
};

// Grouped skills by category for easy rendering
export const skillsByCategory = getAllCategories().reduce((acc, category) => {
  acc[category] = getSkillsByCategory(category);
  return acc;
}, {} as Record<string, Skill[]>);
