
import { createClient } from '@supabase/supabase-js';

// These would normally be environment variables
const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// In a real environment, we'd use:
// export const supabase = createClient(process.env.SUPABASE_URL, process.env.API_KEY);
// For this demo, we'll provide a client that the user can configure.
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Mock data helper if Supabase isn't configured
export const isSupabaseConfigured = SUPABASE_URL !== 'https://placeholder.supabase.co';

export const mockData = {
  profile: {
    name: "Saka Sheriff Alade",
    title: "Web Developer & EdTech Builder",
    bio: "Multi-disciplinary developer focused on building scalable frontend applications, robust backend systems, and innovative EdTech solutions with a strong foundation in Quality Assurance and Data Analysis.",
    avatar_url: "https://picsum.photos/400/400",
    email: "saka@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com"
  },
  skills: [
    { id: '1', name: 'React & TypeScript', category: 'Frontend', proficiency: 95, icon: 'fab fa-react' },
    { id: '2', name: 'Node.js & Express', category: 'Backend', proficiency: 90, icon: 'fab fa-node-js' },
    { id: '3', name: 'Cypress & Selenium', category: 'QA', proficiency: 85, icon: 'fas fa-vial' },
    { id: '4', name: 'Tableau & SQL', category: 'Data', proficiency: 80, icon: 'fas fa-chart-line' },
    { id: '5', name: 'Bubble.io & Airtable', category: 'No-Code', proficiency: 88, icon: 'fas fa-cubes' },
    { id: '6', name: 'Moodle & LMS Design', category: 'EdTech', proficiency: 92, icon: 'fas fa-graduation-cap' }
  ],
  projects: [
    {
      id: 'p1',
      title: "EduLink Pro",
      description: "A comprehensive LMS platform with real-time student tracking and automated grading systems.",
      tech_stack: ["React", "Firebase", "Node.js"],
      image_url: "https://picsum.photos/600/400?random=1",
      category: "EdTech"
    },
    {
      id: 'p2',
      title: "QA Automate Dashboard",
      description: "Custom reporting dashboard for cross-browser testing automation suites.",
      tech_stack: ["Python", "Selenium", "PostgreSQL"],
      image_url: "https://picsum.photos/600/400?random=2",
      category: "QA"
    },
    {
      id: 'p3',
      title: "FinData Viz",
      description: "Interactive data visualization tool for financial market analysis.",
      tech_stack: ["D3.js", "React", "AWS"],
      image_url: "https://picsum.photos/600/400?random=3",
      category: "Data Analysis"
    }
  ],
  certificates: [
    { id: 'c1', name: 'Advanced React Patterns', issuer: 'Frontend Masters', date: '2023', image_url: 'https://picsum.photos/200/200?random=4' },
    { id: 'c2', name: 'ISTQB Certified Tester', issuer: 'ISTQB', date: '2022', image_url: 'https://picsum.photos/200/200?random=5' }
  ]
};
