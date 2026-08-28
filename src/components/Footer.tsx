import React from 'react';
import {
  Phone,
  Send,
  Instagram,
  Facebook,
  Github,
  Mail,
  ArrowUp,
  Linkedin,
  Terminal,
  Heart,
} from 'lucide-react';
import { Language, SocialLinks } from '../types';
import { translations } from '../i18n/translations';

interface FooterProps {
  currentLang: Language;
  socialLinks: SocialLinks;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, socialLinks, onNavigate }) => {
  const t = translations[currentLang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'statistics', label: t.nav.statistics },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-zinc-100/90 dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-16 pb-12 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200/80 dark:border-zinc-800/80">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-zinc-950 dark:text-white">
                Dilshod Vapayev
              </span>
            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              {t.footer.bio}
            </p>

            <div className="text-xs text-zinc-500 font-mono">
              Designed & engineered with Apple & Linear design principles.
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons Col */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white mb-4">
              {t.footer.connectTitle}
            </h4>
            <p className="text-xs text-zinc-500 mb-4">
              Click any channel below to directly dial, message on Telegram, or view profiles:
            </p>

            {/* 5 Clickable Social Badges (No Facebook) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {/* Phone Dialer */}
              <a
                id="footer-social-phone"
                href={`tel:${socialLinks.phone}`}
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 hover:shadow-md transition-all group"
                title={`Call ${socialLinks.phone}`}
              >
                <Phone className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[10px] font-medium">Phone</span>
              </a>

              {/* Telegram */}
              <a
                id="footer-social-telegram"
                href={socialLinks.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-sky-500 hover:border-sky-500/50 hover:shadow-md transition-all group"
                title="Open Telegram Profile"
              >
                <Send className="w-5 h-5 text-sky-500 group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[10px] font-medium">Telegram</span>
              </a>

              {/* Instagram */}
              <a
                id="footer-social-instagram"
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-pink-500 hover:border-pink-500/50 hover:shadow-md transition-all group"
                title="Open Instagram"
              >
                <Instagram className="w-5 h-5 text-pink-500 group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[10px] font-medium">Instagram</span>
              </a>

              {/* GitHub */}
              <a
                id="footer-social-github"
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 hover:shadow-md transition-all group"
                title="Open GitHub"
              >
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[10px] font-medium">GitHub</span>
              </a>

              {/* Email */}
              <a
                id="footer-social-email"
                href={`mailto:${socialLinks.email}`}
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-500 hover:border-rose-500/50 hover:shadow-md transition-all group sm:col-span-2 md:col-span-1"
                title={`Send Email to ${socialLinks.email}`}
              >
                <Mail className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform mb-1" />
                <span className="text-[10px] font-medium">Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Dilshod Vapayev.</span>
            <span>{t.footer.rightsReserved}</span>
          </div>

          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
