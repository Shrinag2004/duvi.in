export interface Solution {
  id: string;
  title: string;
  slug: string;
  description: string;
  imagePath: string;
  icon: string;
}

export interface AboutDivision {
  title: string;
  description: string;
  highlights: string[];
}

export interface UniformSegment {
  name: string;
  description: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  imagePath: string;
  category?: string;
}

export interface Testimonial {
  id: string;
  name: string;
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
  /**
   * Heading for the overview section. Set it per solution because the
   * titles differ in number: "Travel Gear" and "Luxury Gifting" are mass
   * nouns, "New Joiner Kit" is singular, and only a couple are plural, so
   * no single generated phrase is grammatical for all of them.
   */
  overviewHeading: string;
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
  body: string;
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

