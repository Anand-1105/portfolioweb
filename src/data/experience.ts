/**
 * Experience data structure and content
 * Requirements: 1.1 - Scroll-triggered animations for experience timeline
 */

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  accomplishments: string[];
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    period: 'Jan 2022 - Present',
    description: 'Leading development of enterprise-scale web applications with focus on performance and user experience.',
    accomplishments: [
      'Architected and implemented microservices infrastructure serving 1M+ users',
      'Reduced application load time by 60% through optimization strategies',
      'Mentored team of 5 junior developers and established coding standards',
      'Led migration from monolithic to microservices architecture'
    ],
    logo: '/logos/tech-innovations.svg'
  },
  {
    id: 'exp-2',
    role: 'Frontend Developer',
    company: 'Digital Solutions Co.',
    period: 'Mar 2020 - Dec 2021',
    description: 'Developed responsive web applications using modern JavaScript frameworks and design systems.',
    accomplishments: [
      'Built reusable component library used across 10+ projects',
      'Improved accessibility compliance to WCAG 2.1 AA standards',
      'Implemented CI/CD pipeline reducing deployment time by 40%',
      'Collaborated with UX team to create design system'
    ],
    logo: '/logos/digital-solutions.svg'
  },
  {
    id: 'exp-3',
    role: 'Web Developer',
    company: 'Creative Agency',
    period: 'Jun 2018 - Feb 2020',
    description: 'Created engaging websites and interactive experiences for diverse clients across industries.',
    accomplishments: [
      'Delivered 20+ client projects with 100% on-time completion rate',
      'Developed custom WordPress themes and plugins',
      'Implemented advanced animations using GSAP and Three.js',
      'Increased client satisfaction scores by 35%'
    ],
    logo: '/logos/creative-agency.svg'
  },
  {
    id: 'exp-4',
    role: 'Junior Developer',
    company: 'StartUp Labs',
    period: 'Jan 2017 - May 2018',
    description: 'Contributed to rapid prototyping and MVP development for various startup projects.',
    accomplishments: [
      'Built MVPs for 5 successful startup launches',
      'Learned and applied modern web development practices',
      'Participated in agile development processes',
      'Contributed to open-source projects'
    ],
    logo: '/logos/startup-labs.svg'
  }
];

// Helper functions for experience data
export const getExperienceById = (id: string): Experience | undefined => {
  return experiences.find(exp => exp.id === id);
};

export const getTotalYearsOfExperience = (): number => {
  // Calculate from earliest start date to present
  const startYear = 2017;
  const currentYear = new Date().getFullYear();
  return currentYear - startYear;
};

export const getRecentExperiences = (count: number = 3): Experience[] => {
  return experiences.slice(0, count);
};
