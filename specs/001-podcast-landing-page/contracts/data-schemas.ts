/**
 * Data Schemas and Type Definitions
 * Generated: 2025-09-24
 * Feature: 001-podcast-landing-page
 */

// ============================================
// Core Enums
// ============================================

export enum Category {
  TECHNOLOGY = "技术",
  BUSINESS = "商业",
  CULTURE = "文化",
  EDUCATION = "教育",
  ENTERTAINMENT = "娱乐",
  LIFESTYLE = "生活",
  NEWS = "新闻",
  SPORTS = "体育"
}

// ============================================
// Core Interfaces
// ============================================

/**
 * Episode - 播客节目实体
 */
export interface Episode {
  id: number;
  title: string;
  description: string;
  fullDescription?: string;
  duration: string;
  publishDate: string;
  episodeNumber: number;
  thumbnail: string;
  coverImage?: string;
  category: Category;
  tags?: string[];
  isFeatured?: boolean;
  listens?: number;
}

/**
 * Category Info - 分类显示信息
 */
export interface CategoryInfo {
  key: Category;
  label: string;
  color: string;
  icon?: string;
}

/**
 * FAQ Item - 常见问题项
 */
export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
  order: number;
}

/**
 * Team Member - 团队成员
 */
export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
}

/**
 * Podcast Stats - 播客统计
 */
export interface PodcastStats {
  totalEpisodes: number;
  totalListens: number;
  subscriberCount: number;
  yearsActive: number;
}

/**
 * Social Link - 社交媒体链接
 */
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

/**
 * About Content - 关于页面内容
 */
export interface AboutContent {
  title: string;
  subtitle?: string;
  description: string;
  mission?: string;
  team?: TeamMember[];
  stats?: PodcastStats;
  socialLinks?: SocialLink[];
}

/**
 * Site Configuration - 站点配置
 */
export interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  siteImage: string;
  author: string;
  copyright: string;
  googleAnalytics?: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
}

// ============================================
// Response Types (for future API extension)
// ============================================

export interface EpisodesResponse {
  episodes: Episode[];
  total: number;
  page?: number;
  pageSize?: number;
}

export interface FilterOptions {
  category?: Category;
  tags?: string[];
  search?: string;
  sortBy?: 'date' | 'number' | 'popular';
  order?: 'asc' | 'desc';
}

// ============================================
// Component Props Types
// ============================================

export interface EpisodeCardProps {
  episode: Episode;
  variant?: 'default' | 'featured' | 'compact';
  onClick?: (episode: Episode) => void;
}

export interface CategoryFilterProps {
  categories: CategoryInfo[];
  selected?: Category;
  onChange: (category: Category | null) => void;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// ============================================
// Page Props Types
// ============================================

export interface HomePageProps {
  featuredEpisode: Episode;
  recentEpisodes: Episode[];
  categories: CategoryInfo[];
}

export interface EpisodesPageProps {
  episodes: Episode[];
  categories: CategoryInfo[];
}

export interface AboutPageProps {
  content: AboutContent;
}

export interface FAQPageProps {
  items: FAQItem[];
}

// ============================================
// Utility Types
// ============================================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// ============================================
// Type Guards
// ============================================

export function isEpisode(obj: any): obj is Episode {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
    typeof obj.title === 'string' &&
    typeof obj.description === 'string' &&
    typeof obj.duration === 'string' &&
    typeof obj.publishDate === 'string' &&
    typeof obj.episodeNumber === 'number' &&
    typeof obj.thumbnail === 'string' &&
    Object.values(Category).includes(obj.category)
  );
}

export function isFAQItem(obj: any): obj is FAQItem {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
    typeof obj.question === 'string' &&
    typeof obj.answer === 'string' &&
    typeof obj.order === 'number'
  );
}

// ============================================
// Constants
// ============================================

export const CATEGORY_INFO: CategoryInfo[] = [
  { key: Category.TECHNOLOGY, label: "技术", color: "#3B82F6", icon: "tech" },
  { key: Category.BUSINESS, label: "商业", color: "#10B981", icon: "business" },
  { key: Category.CULTURE, label: "文化", color: "#8B5CF6", icon: "culture" },
  { key: Category.EDUCATION, label: "教育", color: "#F59E0B", icon: "education" },
  { key: Category.ENTERTAINMENT, label: "娱乐", color: "#EF4444", icon: "entertainment" },
  { key: Category.LIFESTYLE, label: "生活", color: "#EC4899", icon: "lifestyle" },
  { key: Category.NEWS, label: "新闻", color: "#6B7280", icon: "news" },
  { key: Category.SPORTS, label: "体育", color: "#14B8A6", icon: "sports" }
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  siteName: "Modern Podcast",
  siteDescription: "探索精彩的播客世界",
  siteUrl: "https://podcast.example.com",
  siteImage: "/og-image.jpg",
  author: "Podcast Team",
  copyright: "© 2024 Modern Podcast. All rights reserved.",
  theme: {
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    fontFamily: "system-ui, -apple-system, sans-serif"
  }
};

// ============================================
// Mock Data Generators (for testing)
// ============================================

export function generateMockEpisode(overrides?: Partial<Episode>): Episode {
  const id = Math.floor(Math.random() * 1000);
  return {
    id,
    title: `Episode ${id}`,
    description: "This is a mock episode description for testing purposes.",
    duration: "30:00",
    publishDate: new Date().toISOString(),
    episodeNumber: id,
    thumbnail: `/images/episode-${id}.jpg`,
    category: Category.TECHNOLOGY,
    listens: Math.floor(Math.random() * 10000),
    ...overrides
  };
}

export function generateMockFAQItem(overrides?: Partial<FAQItem>): FAQItem {
  const id = Math.floor(Math.random() * 100);
  return {
    id,
    question: "What is this podcast about?",
    answer: "This podcast covers various topics in technology and innovation.",
    order: id,
    ...overrides
  };
}