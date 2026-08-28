import {
  AboutCard,
  AppSettings,
  Experience,
  ProfileData,
  Project,
  SEOSettings,
  Skill,
  SocialLinks,
  VisitorLog,
} from '../types';

export const initialProfile: ProfileData = {
  name: 'Dilshod Vapayev',
  roleTitle: 'Full Stack & Software Engineer',
  headline: 'Crafting ultra-fast, resilient, and visually captivating digital products with Apple & Linear precision.',
  bio: 'Software Engineer with deep expertise in building enterprise-grade full-stack architectures, high-concurrency web services, and modern UI/UX design systems.',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
  location: 'Uzbekistan, Xiva',
  availableForHire: true,
  experienceYears: 5,
  completedProjects: 38,
  happyClients: 29,
  codeCommits: 3450,
  telegramResponseTime: '< 15 daqiqa',
  resumeUrl: 'https://vapayev1.github.io/vapayevv/',
};

export const initialAboutCards: AboutCard[] = [
  {
    id: 'card-1',
    icon: 'Layers',
    title: 'Toza arxitektura va kod sifati',
    description: 'Clean Architecture, Domain-Driven Design (DDD) va TypeScript qatʼiy qoidalariga asoslangan xavfsiz va kengayuvchan tizimlar.',
    badge: 'Architecture',
    statNumber: '99.98%',
    statLabel: 'Tizim barqarorligi',
  },
  {
    id: 'card-2',
    icon: 'Zap',
    title: 'Chaqmoqdek tez ishlash va optimizatsiya',
    description: 'Next.js Server Components, Edge CDN keshlar va PageSpeed 100/100 koʻrsatkichlari bilan yuqori konversiyali tezlik.',
    badge: 'Performance',
    statNumber: '< 0.4s',
    statLabel: 'Oʻrtacha yuklanish',
  },
  {
    id: 'card-3',
    icon: 'Sparkles',
    title: 'Apple & Linear darajasidagi estetika',
    description: 'Framer Motion mikro-animatsiyalari, mukammal tipografik ierarxiya va koʻzni charchatmaydigan ergonomik UI/UX.',
    badge: 'UI/UX Craft',
    statNumber: '60 FPS',
    statLabel: 'Silliq animatsiya',
  },
  {
    id: 'card-4',
    icon: 'Cpu',
    title: 'Cloud Infratuzilma, DevOps va AI',
    description: 'Docker konteynerizatsiyasi, Kubernetes, CI/CD avtomatlashtirish hamda Gemini va LLM sunʼiy intellekt integratsiyalari.',
    badge: 'DevOps & AI',
    statNumber: '100k+',
    statLabel: 'RPS yuklamaga bardosh',
  },
];

export const initialProjects: Project[] = [];

export const initialSkills: Skill[] = [
  // Frontend
  { id: 's-1', name: 'React 19 & Next.js (App Router)', category: 'Frontend', proficiency: 98, iconName: 'Atom', yearsExp: '6+', isPopular: true },
  { id: 's-2', name: 'TypeScript', category: 'Frontend', proficiency: 96, iconName: 'Code2', yearsExp: '6+', isPopular: true },
  { id: 's-3', name: 'Tailwind CSS & Shadcn UI', category: 'Frontend', proficiency: 98, iconName: 'Palette', yearsExp: '5+', isPopular: true },
  { id: 's-4', name: 'Framer Motion & Smooth UX', category: 'Frontend', proficiency: 92, iconName: 'Sparkles', yearsExp: '4+', isPopular: true },
  { id: 's-5', name: 'Vue.js & Nuxt', category: 'Frontend', proficiency: 84, iconName: 'Layers', yearsExp: '3+' },

  // Backend
  { id: 's-6', name: 'Node.js & Express / NestJS', category: 'Backend', proficiency: 95, iconName: 'Server', yearsExp: '6+', isPopular: true },
  { id: 's-7', name: 'PostgreSQL & Prisma / Drizzle ORM', category: 'Backend', proficiency: 94, iconName: 'Database', yearsExp: '5+', isPopular: true },
  { id: 's-8', name: 'REST & GraphQL APIs / tRPC', category: 'Backend', proficiency: 92, iconName: 'Network', yearsExp: '5+' },
  { id: 's-9', name: 'Go (Golang)', category: 'Backend', proficiency: 82, iconName: 'Terminal', yearsExp: '3+' },
  { id: 's-10', name: 'Python & FastAPI', category: 'Backend', proficiency: 86, iconName: 'FileCode2', yearsExp: '4+' },

  // Cloud & DB
  { id: 's-11', name: 'Docker & Kubernetes', category: 'Database & Cloud', proficiency: 88, iconName: 'Container', yearsExp: '4+', isPopular: true },
  { id: 's-12', name: 'Redis Caching & Pub/Sub', category: 'Database & Cloud', proficiency: 90, iconName: 'Flame', yearsExp: '4+' },
  { id: 's-13', name: 'AWS & Google Cloud Run', category: 'Database & Cloud', proficiency: 89, iconName: 'Cloud', yearsExp: '4+', isPopular: true },
  { id: 's-14', name: 'MongoDB & Cloud SQL', category: 'Database & Cloud', proficiency: 87, iconName: 'Boxes', yearsExp: '5+' },

  // Mobile & AI
  { id: 's-15', name: 'Gemini AI API & LLM Workflows', category: 'Mobile & AI', proficiency: 94, iconName: 'Bot', yearsExp: '2+', isPopular: true },
  { id: 's-16', name: 'React Native & Expo', category: 'Mobile & AI', proficiency: 85, iconName: 'Smartphone', yearsExp: '3+' },
  { id: 's-17', name: 'LangChain & Vector DBs (Pinecone)', category: 'Mobile & AI', proficiency: 83, iconName: 'Brain', yearsExp: '2+' },

  // Tools & DevOps
  { id: 's-18', name: 'Git, GitHub Actions & CI/CD', category: 'Tools & DevOps', proficiency: 96, iconName: 'GitBranch', yearsExp: '6+', isPopular: true },
  { id: 's-19', name: 'Nginx, Reverse Proxies & Linux', category: 'Tools & DevOps', proficiency: 90, iconName: 'ShieldCheck', yearsExp: '5+' },
  { id: 's-20', name: 'Jest, Playwright & Unit Testing', category: 'Tools & DevOps', proficiency: 88, iconName: 'CheckCircle2', yearsExp: '4+' },
];

export const initialExperience: Experience[] = [
  {
    id: 'exp-1',
    role: 'Lead Full Stack Architect',
    company: 'FinApex Global Technologies',
    period: '2024 — Hozirgacha',
    location: 'Toshkent / Masofaviy (London, UK)',
    type: 'Lead',
    description: 'Yirik xalqaro toʻlov va banking tizimlari arxitekturasini loyihalash, 12 kishilik dasturchilar guruhini boshqarish hamda yuqori yuklamali microservices tizimlarini optimallashtirish.',
    highlights: [
      'Next.js 15 va Node.js mikroservislariga oʻtish orqali tizim javob tezligini 42% ga oshirildi',
      'Kuniga 1.5M+ tranzaksiyalarga xizmat koʻrsatuvchi xavfsiz toʻlov shlyuzi yaratildi',
      'CI/CD jarayonlarini avtomatlashtirish hisobiga deploy vaqtini 25 daqiqadan 3 daqiqaga qisqartirildi',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
  },
  {
    id: 'exp-2',
    role: 'Senior Frontend & UI/UX Engineer',
    company: 'NovaScale Digital Studio',
    period: '2022 — 2024',
    location: 'Toshkent, Oʻzbekiston',
    type: 'Full-time',
    description: 'AQSH va Yevropa mijozlari uchun Apple hamda Linear standartlaridagi yuqori sifatli SaaS mahsulotlari va interaktiv platformalarni ishlab chiqish.',
    highlights: [
      'Framer Motion va Tailwind asosida 40+ komponentdan iborat ichki Dizayn Tizimi (Design System) qurildi',
      'PageSpeed va SEO optimizatsiyasi orqali saytlar organik trafigi 180% ga oshdi',
      'WebSocket asosida real-vaqt hamkorlik (real-time collaboration) moduli joriy qilindi',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'GraphQL', 'Jest'],
  },
  {
    id: 'exp-3',
    role: 'Full Stack Software Developer',
    company: 'TechWave Solutions',
    period: '2020 — 2022',
    location: 'Toshkent, Oʻzbekiston',
    type: 'Full-time',
    description: 'Elektron tijorat, CRM va mobil ilovalar uchun REST API hamda zamonaviy SPA web ilovalarini yaratish.',
    highlights: [
      'Oʻzbekistondagi 50,000+ faol xaridorga ega e-commerce doʻkonining backend va frontend qismi noldan yozildi',
      'Telegram bot va SMS xabarnomalar integratsiyasi yoʻlga qoʻyildi',
    ],
    technologies: ['React', 'Express.js', 'PostgreSQL', 'Prisma', 'Redux Toolkit', 'Nginx'],
  },
  {
    id: 'exp-4',
    role: 'Junior Web Developer',
    company: 'InnoIT Labs',
    period: '2018 — 2020',
    location: 'Toshkent, Oʻzbekiston',
    type: 'Full-time',
    description: 'Korporativ web-saytlar, landing pagelar va interaktiv interfeyslarni dasturlash.',
    highlights: [
      '30 dan ortiq korporativ web-saytlar sifatli va oʻz vaqtida topshirildi',
      'Responsive va mobil moslashuvchanlik boʻyicha yuqori standartlar joriy etildi',
    ],
    technologies: ['JavaScript', 'HTML5/CSS3', 'Vue.js', 'Node.js', 'MySQL'],
  },
];

export const initialSocialLinks: SocialLinks = {
  phone: '+998919155048',
  telegram: 'https://t.me/vapayevvv',
  telegramChannel: 'https://t.me/vapayevvv',
  instagram: 'https://instagram.com/vapayevv._7',
  github: 'https://vapayev1.github.io/vapayevv/',
  email: 'vapayevg1t@gmail.com',
  linkedin: 'https://vapayev1.github.io/vapayevv/',
};

export const initialSEOSettings: SEOSettings = {
  metaTitle: 'Dilshod Vapayev — Full Stack & Software Engineer Portfolio',
  metaDescription: 'Personal portfolio of Dilshod Vapayev, Full Stack Developer from Khiva, Uzbekistan. Next.js, React, TypeScript, and modern software engineering.',
  keywords: 'Dilshod Vapayev, Full Stack Developer, Next.js Portfolio, React, TypeScript, Tailwind CSS, Khiva, Uzbekistan, Telegram Bot',
  ogImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
  authorName: 'Dilshod Vapayev',
  canonicalUrl: 'https://vapayev1.github.io/vapayevv/',
  robotsTxt: 'User-agent: *\nAllow: /\nSitemap: https://vapayev1.github.io/vapayevv/sitemap.xml',
};

export const initialAppSettings: AppSettings = {
  telegramBotToken: '',
  telegramChatId: '',
  telegramEnabled: true,
  enablePublicStats: true,
};

export const generateSampleVisitorLogs = (): VisitorLog[] => {
  const cities = [
    { city: 'Tashkent', country: 'Uzbekistan', ip: '84.54.72.102' },
    { city: 'Samarkand', country: 'Uzbekistan', ip: '84.54.88.45' },
    { city: 'London', country: 'United Kingdom', ip: '51.148.12.33' },
    { city: 'San Francisco', country: 'United States', ip: '192.241.144.11' },
    { city: 'Berlin', country: 'Germany', ip: '85.214.132.89' },
    { city: 'Istanbul', country: 'Turkey', ip: '88.247.19.122' },
    { city: 'Tokyo', country: 'Japan', ip: '133.242.18.9' },
    { city: 'Dubai', country: 'United Arab Emirates', ip: '94.200.114.50' },
    { city: 'Almaty', country: 'Kazakhstan', ip: '95.56.24.110' },
    { city: 'Moscow', country: 'Russia', ip: '178.62.204.90' },
    { city: 'Dushanbe', country: 'Tajikistan', ip: '217.11.176.4' },
  ];

  const devices = ['MacBook Pro (macOS)', 'iPhone 16 Pro (iOS)', 'Dell XPS 15 (Windows 11)', 'iPad Pro (iPadOS)', 'Samsung Galaxy S24 (Android 15)', 'Linux ThinkPad (Ubuntu)'];
  const browsers = ['Chrome 132', 'Safari 18.2', 'Arc Browser 1.6', 'Firefox 134', 'Edge 132'];
  const referrers = ['Direct Search (Google)', 'GitHub Profile', 'Telegram Channel', 'LinkedIn Post', 'Twitter / X', 'ProductHunt', 'Direct URL'];
  const pages = ['/', '/#projects', '/#skills', '/#contact', '/#about', '/#experience'];

  const logs: VisitorLog[] = [];
  const now = Date.now();

  // Create 120 realistic visitor records distributed across past 6 months to today
  for (let i = 0; i < 120; i++) {
    const randomCity = cities[i % cities.length];
    const hoursAgo = Math.floor(Math.pow(Math.random(), 2.2) * 24 * 90); // Weighted towards recent
    const date = new Date(now - hoursAgo * 3600 * 1000);
    const deviceStr = devices[i % devices.length];
    const os = deviceStr.includes('macOS') ? 'macOS' : deviceStr.includes('iOS') ? 'iOS' : deviceStr.includes('Windows') ? 'Windows' : deviceStr.includes('Android') ? 'Android' : 'Linux';

    logs.push({
      id: `log-${i + 1}`,
      timestamp: date.toISOString(),
      ip: randomCity.ip,
      country: randomCity.country,
      city: randomCity.city,
      device: deviceStr,
      browser: browsers[i % browsers.length],
      os,
      referrer: referrers[i % referrers.length],
      page: pages[i % pages.length],
    });
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};
