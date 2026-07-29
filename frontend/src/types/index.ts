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

// ── Brand Catalogue ──────────────────────────────────────────────────────────

export interface CatalogueBrand {
  id: string;
  name: string;
  slug: string;
  /** Absolute path under /public, or empty string if no logo asset yet */
  logoPath: string;
  /** Whether a dedicated brand detail page exists */
  hasPage: boolean;
  tagline?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface BrandSubcategory {
  id: string;
  name: string;
  slug: string;
  /** First image or dedicated thumbnail shown on the subcategory card */
  thumbnail: string;
  images: ProductImage[];
}

export interface BrandCategorySection {
  id: string;
  name: string;
  slug: string;
  /** Image shown on the overview category card */
  thumbnail: string;
  /** PDF path under /public for download */
  cataloguePdf?: string;
  subcategories: BrandSubcategory[];
}

export interface BrandDetail {
  id: string;
  name: string;
  slug: string;
  logoPath: string;
  /** Light/white logo variant for dark backgrounds (e.g. the brand hero) */
  logoLightPath?: string;
  tagline: string;
  description: string;
  mainCataloguePdf: string;
  categories: BrandCategorySection[];
}
