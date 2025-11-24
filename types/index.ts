// types/index.ts
export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    github?: string;
    live?: string;
    featured?: boolean;
  }
  
  export interface SkillCategory {
    category: string;
    items: string[];
  }
  
  export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
  }