import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Terminal } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  return (
    <motion.div
      id="portfolio-loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1.1, ease: 'easeInOut' }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 text-white select-none pointer-events-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Glow backdrop */}
        <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 blur-3xl rounded-full opacity-60" />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700/50 shadow-2xl flex items-center justify-center mb-6"
        >
          <Terminal className="w-8 h-8 text-blue-400" />
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-1 -right-1 text-amber-400"
          >
            <Sparkles className="w-4 h-4" />
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
            Azim Karimov
          </h2>
          <p className="text-xs text-zinc-400 tracking-widest uppercase mt-1 font-mono">
            Portfolio & Systems Studio
          </p>
        </motion.div>

        {/* Minimal Progress Bar */}
        <div className="w-48 h-1 bg-zinc-800 rounded-full mt-6 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-teal-400"
          />
        </div>
      </div>
    </motion.div>
  );
};
