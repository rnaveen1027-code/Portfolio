export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 1 to 100
  iconName: string;
  description: string;
  popular?: boolean;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: string;
  tags: string[];
  image: string;
  demoUrl?: string;
  githubUrl: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
  highlights?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  technologies: string[];
  companyLogo?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
  icon: string;
}

export interface DeveloperBio {
  name: string;
  role: string;
  subtitle: string;
  bioText: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  availableForHire: boolean;
  resumeUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
