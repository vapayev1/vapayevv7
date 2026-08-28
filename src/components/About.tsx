import React from 'react';
import { motion } from 'motion/react';
import {
  Layers,
  Zap,
  Sparkles,
  Cpu,
  Check,
  ShieldCheck,
  Activity,
  Code,
  Smartphone,
  Globe2,
} from 'lucide-react';
import { AboutCard, Language } from '../types';
import { translations } from '../i18n/translations';

interface AboutProps {
  aboutCards: AboutCard[];
  currentLang: Language;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Layers,
  Zap,
  Sparkles,
  Cpu,
  ShieldCheck,
  Activity,
  Code,
  Smartphone,
  Globe2,
};

export const About: React.FC<AboutProps> = ({ aboutCards, currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-blue-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.about.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            {t.about.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-4"
          >
            {t.about.subtitle}
          </motion.p>
        </div>

        {/* 4 Animated Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aboutCards.map((card, idx) => {
            const IconComponent = ICON_MAP[card.icon] || Sparkles;

            return (
              <motion.div
                key={card.id || idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm hover:shadow-xl transition-all duration-300 backdrop-blur-sm overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle gradient glow on hover */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 shadow-md flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono tracking-wide">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Card Stat Footer */}
                {card.statNumber && (
                  <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                        {card.statNumber}
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 ml-2">
                        {card.statLabel}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
