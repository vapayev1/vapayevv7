import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Atom,
  Palette,
  Sparkles,
  Layers,
  Server,
  Database,
  Network,
  Terminal,
  FileCode2,
  Container,
  Flame,
  Cloud,
  Boxes,
  Bot,
  Smartphone,
  Brain,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Search,
  Cpu,
} from 'lucide-react';
import { Language, Skill } from '../types';
import { translations } from '../i18n/translations';

interface SkillsProps {
  skills: Skill[];
  currentLang: Language;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Atom,
  Palette,
  Sparkles,
  Layers,
  Server,
  Database,
  Network,
  Terminal,
  FileCode2,
  Container,
  Flame,
  Cloud,
  Boxes,
  Bot,
  Smartphone,
  Brain,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Cpu,
};

export const Skills: React.FC<SkillsProps> = ({ skills, currentLang }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const t = translations[currentLang];

  const categories = [
    { key: 'All', label: t.skills.all },
    { key: 'Frontend', label: t.skills.frontend },
    { key: 'Backend', label: t.skills.backend },
    { key: 'Database & Cloud', label: t.skills.cloudDb },
    { key: 'Mobile & AI', label: t.skills.mobileAi },
    { key: 'Tools & DevOps', label: t.skills.toolsDevops },
  ];

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4 border border-indigo-500/20"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.skills.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white"
          >
            {t.skills.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-4"
          >
            {t.skills.subtitle}
          </motion.p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto mask-linear-gradient">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.key
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200/80 dark:border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 focus:border-blue-500 focus:outline-none text-zinc-900 dark:text-white placeholder-zinc-400"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const IconComponent = ICON_MAP[skill.iconName] || Code2;
              return (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -2 }}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
                          {skill.name}
                          {skill.isPopular && (
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Core skill" />
                          )}
                        </h4>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                          {skill.yearsExp} {t.skills.years}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
