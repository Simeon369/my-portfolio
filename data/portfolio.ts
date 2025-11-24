import { Project, SkillCategory } from '@/types';

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL', 'MongoDB'],
  },
  {
    category: 'Tools & Others',
    items: ['Git', 'Docker', 'AWS', 'CI/CD', 'Figma', 'PostgreSQL'],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce platform built with Next.js and Stripe integration. Features include product catalog, shopping cart, user authentication, and payment processing.',
    image: '/images/project-1.jpg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS', 'MongoDB'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    image: '/images/project-2.jpg',
    technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Express'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description:
      'A beautiful weather dashboard that displays current weather conditions and forecasts for multiple cities using a weather API.',
    image: '/images/project-3.jpg',
    technologies: ['React', 'API Integration', 'Chart.js', 'CSS3'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description:
      'Analytics dashboard for tracking social media metrics, engagement rates, and performance insights across multiple platforms.',
    image: '/images/project-4.jpg',
    technologies: ['Next.js', 'Python', 'Data Visualization', 'REST APIs'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
  {
    id: 5,
    title: 'Blog Platform',
    description:
      'A modern blog platform with markdown support, syntax highlighting, and a clean, responsive design optimized for reading.',
    image: '/images/project-5.jpg',
    technologies: ['Next.js', 'Markdown', 'MDX', 'Tailwind CSS'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
  {
    id: 6,
    title: 'Fitness Tracker',
    description:
      'A comprehensive fitness tracking application with workout logging, progress tracking, and personalized workout recommendations.',
    image: '/images/project-6.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'Express'],
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
];

export const personalInfo = {
  name: 'John Doe',
  title: 'Full Stack Developer',
  location: 'San Francisco, CA',
  email: 'john.doe@example.com',
  bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.',
  longBio: `I'm a passionate full-stack developer with a strong background in modern web technologies. 
  I specialize in building responsive, performant, and user-friendly applications. 
  My expertise spans across the entire development stack, from crafting beautiful user interfaces 
  to designing robust backend systems.`,
};
