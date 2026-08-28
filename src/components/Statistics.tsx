import React from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Briefcase,
  Users,
  GitCommit,
  Send,
  Sparkles,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { Language, ProfileData } from '../types';
import { translations } from '../i18n/translations';

interface StatisticsProps {
  profile: ProfileData;
  currentLang: Language;
}

export const Statistics: React.FC<StatisticsProps> = ({ profile, currentLang }) => {
  const t = translations[currentLang];

  const stats = [
    {
      icon: Briefcase,
      value: `${profile.experienceYears}+`,
      label: t.statistics.expYears,
      change: '+100% Growth',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: TrendingUp,
      value: `${profile.completedProjects}+`,
      label: t.statistics.completedProjects,
      change: '48 Released',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Users,
      value: `${profile.happyClients}+`,
      label: t.statistics.happyClients,
      change: '100% Satisfied',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: GitCommit,
      value: `${profile.codeCommits.toLocaleString()}+`,
      label: t.statistics.commitsStars,
      change: 'Daily Active',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Send,
      value: profile.telegramResponseTime,
      label: t.statistics.telegramSpeed,
      change: 'Ultra Fast',
      color: 'from-sky-500 to-blue-600',
    },
  ];

  return (
    <section id="statistics" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{t.statistics.liveDataBadge}</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            {t.statistics.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-4"
          >
            {t.statistics.subtitle}
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 flex items-center justify-center text-zinc-700 dark:text-zinc-300 shadow-sm">
                    <Icon className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                    {item.change}
                  </span>
                </div>

                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white font-mono tracking-tight">
                    {item.value}
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-medium leading-snug">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
