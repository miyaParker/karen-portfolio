
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  year: string;
  description?: string;
  fullDescription?: string;
  role?: string;
  stack?: string[];
  process?: string[];
  liveLink?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface TechItem {
  name: string;
  level: string;
  icon: string;
}
