// Core entity types for Qryzen Solutions website

export interface Service {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  iconType: string;
  technologies: string[];
  useCases: string[];
  orderIndex: number;
  featured: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  services: string[];
  technologies: string[];
  outcomes: string[];
  startDate: string;
  endDate: string;
  featuredImage: string;
  caseStudyUrl?: string;
  featured: boolean;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;
  isActive: boolean;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  company?: string;
  requirements: string;
  submittedAt?: string;
  status?: 'new' | 'reviewed' | 'contacted';
  serviceInterest?: string[];
}
