export type Language = 'uz' | 'en' | 'ru' | 'tr' | 'tg' | 'kk';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Full Stack' | 'Frontend' | 'Mobile & AI' | 'FinTech' | 'SaaS & E-commerce' | 'DevOps';
  tags: string[];
  imageUrl: string;
  videoUrl?: string;
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  stars?: number;
  completedDate?: string;
  metrics?: { label: string; value: string }[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database & Cloud' | 'Mobile & AI' | 'Tools & DevOps';
  proficiency: number; // 0 to 100
  iconName: string;
  yearsExp: string;
  isPopular?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Remote' | 'Lead';
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface AboutCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  statNumber?: string;
  statLabel?: string;
}

export interface ContactMessage {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  message: string;
  createdAt: string;
  read: boolean;
  ip?: string;
  country?: string;
  city?: string;
  device?: string;
  browser?: string;
}

export interface SocialLinks {
  phone: string;
  telegram: string;
  telegramChannel?: string;
  instagram: string;
  facebook?: string;
  github: string;
  email: string;
  linkedin?: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  authorName: string;
  canonicalUrl: string;
  robotsTxt: string;
}

export interface ProfileData {
  name: string;
  roleTitle: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  location: string;
  availableForHire: boolean;
  experienceYears: number;
  completedProjects: number;
  happyClients: number;
  codeCommits: number;
  telegramResponseTime: string;
  resumeUrl: string;
}

export interface VisitorLog {
  id: string;
  timestamp: string;
  ip: string;
  country: string;
  city: string;
  device: string;
  browser: string;
  os: string;
  referrer: string;
  page: string;
}

export type AnalyticsRange =
  | 'today'
  | 'yesterday'
  | '7d'
  | '30d'
  | '3m'
  | '6m'
  | '1y'
  | 'all';

export interface AnalyticsSummary {
  range: AnalyticsRange;
  totalViews: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgDuration: string;
  viewsChart: { label: string; views: number; unique: number }[];
  topPages: { page: string; views: number; percentage: number }[];
  deviceBreakdown: { name: string; value: number; color: string }[];
  browserBreakdown: { name: string; value: number; color: string }[];
  osBreakdown: { name: string; value: number; color: string }[];
  countryBreakdown: { name: string; code: string; count: number }[];
  visitorLogs: VisitorLog[];
}

export interface AppSettings {
  telegramBotToken: string;
  telegramChatId: string;
  telegramEnabled: boolean;
  enablePublicStats: boolean;
}
