export interface Solution {
  id: string;
  title: string;
  slug: string;
  description: string;
  imagePath: string;
  icon: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  imagePath: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  rating: number;
}

export interface Brand {
  id: string;
  name: string;
  logoPath: string;
}

export interface Client {
  id: string;
  name: string;
  logoPath: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface SolutionDetail {
  slug: string;
  metaDescription: string;
  heroSubtitle: string;
  overview: string[];
  inclusions: string[];
  process: ProcessStep[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  imagePath: string;
  readTime: number;
}

export interface Benefit {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface Pillar {
  id: string;
  iconName: string;
  title: string;
  description: string;
  accentClass: string;
}

export interface RecentProject {
  id: string;
  title: string;
  category: string;
  imagePath: string;
  span: string;
}

export interface HeroSlide {
  id: string;
  headline: string;
  subheadline: string;
  cta: string;
  href: string;
  imagePath: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SolutionNavLink extends NavLink {
  icon: string;
  description: string;
}
