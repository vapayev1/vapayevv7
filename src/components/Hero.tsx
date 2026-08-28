import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Send,
  Download,
  Sparkles,
  CheckCircle2,
  Code2,
  Database,
  Cpu,
  Layers,
  Terminal,
  Shield,
  Zap,
} from 'lucide-react';
import { Language, ProfileData } from '../types';
import { translations } from '../i18n/translations';

interface HeroProps {
  profile: ProfileData;
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
}

const TECH_ITEMS = [
  { name: 'Next.js 15', icon: Layers },
  { name: 'React 19', icon: Code2 },
  { name: 'TypeScript', icon: Terminal },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Prisma ORM', icon: Database },
  { name: 'Tailwind CSS', icon: Sparkles },
  { name: 'Docker & K8s', icon: Cpu },
  { name: 'Gemini AI API', icon: Zap },
  { name: 'Framer Motion', icon: Sparkles },
  { name: 'Redis Caching', icon: Zap },
  { name: 'Cloudinary', icon: Layers },
  { name: 'Node.js / Express', icon: Shield },
];

export const Hero: React.FC<HeroProps> = ({ profile, currentLang, onNavigate }) => {
  const t = translations[currentLang];

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Background Decorative Gradients & Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-teal-400/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-10 w-[350px] h-[350px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern overlay for Linear subtle feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 dark:bg-zinc-900/90 border border-zinc-700/60 shadow-lg backdrop-blur-md mb-8 group"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-zinc-200 tracking-wide">
              {t.hero.statusAvailable}
            </span>
            <span className="text-zinc-600 dark:text-zinc-500">•</span>
            <span className="text-xs text-blue-400 font-mono">{profile.location.split('&')[0]}</span>
          </motion.div>

          {/* Main Hero Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 max-w-4xl"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
              {t.hero.greeting}{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-teal-400">
                {profile.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-zinc-700 dark:text-zinc-300 tracking-tight">
              {profile.roleTitle}
            </p>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed pt-2">
              {t.hero.subtitle}
            </p>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mt-9"
          >
            <button
              id="hero-cta-projects"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 shadow-xl shadow-black/10 hover:shadow-black/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-cta-contact"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Send className="w-4 h-4" />
              <span>{t.hero.ctaContact}</span>
            </button>

            <a
              id="hero-cta-cv"
              href={profile.resumeUrl || '#contact'}
              target={profile.resumeUrl.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              onClick={(e) => {
                if (!profile.resumeUrl.startsWith('http')) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-blue-500" />
              <span>{t.hero.downloadCv}</span>
            </a>
          </motion.div>

          {/* Quick Metrics Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 mt-14 pt-8 border-t border-zinc-200/60 dark:border-zinc-800/80 w-full max-w-4xl"
          >
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                {profile.experienceYears}+
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {t.hero.yearsExp}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                {profile.completedProjects}+
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {t.hero.completedProjects}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                100%
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {t.hero.clientSatisfaction}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                {profile.telegramResponseTime}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Telegram Response
              </span>
            </div>
          </motion.div>

          {/* Marquee Technology Stack */}
          <div className="w-full mt-14 pt-4 overflow-hidden mask-linear-gradient">
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-4">
              {t.hero.techStack}
            </div>
            <div className="flex items-center justify-center flex-wrap gap-2.5 max-w-4xl mx-auto">
              {TECH_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium backdrop-blur-sm cursor-default transition-shadow hover:shadow-md"
                  >
                    <Icon className="w-3.5 h-3.5 text-blue-500" />
                    <span>{item.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
