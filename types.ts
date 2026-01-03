
export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar_url: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'QA' | 'No-Code' | 'Data' | 'EdTech';
  proficiency: number;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  tech_stack: string[];
  demo_url?: string;
  github_url?: string;
  category: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  image_url: string;
  link?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar_url: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}
