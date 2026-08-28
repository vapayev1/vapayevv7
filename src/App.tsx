import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Statistics } from './components/Statistics';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { ToastContainer, ToastMessage } from './components/Toast';

import {
  AboutCard,
  Experience as ExperienceType,
  Language,
  ProfileData,
  Project,
  SEOSettings,
  Skill,
  SocialLinks,
} from './types';

import {
  initialAboutCards,
  initialExperience,
  initialProfile,
  initialProjects,
  initialSEOSettings,
  initialSkills,
  initialSocialLinks,
} from './data/initialData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    return (localStorage.getItem('apex_lang') as Language) || 'uz';
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('apex_theme');
    if (saved) return saved === 'dark';
    return true; // Default to sleek modern dark mode
  });

  // Main Data States
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [aboutCards, setAboutCards] = useState<AboutCard[]>(initialAboutCards);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [experience, setExperience] = useState<ExperienceType[]>(initialExperience);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>(initialSocialLinks);
  const [seo, setSeo] = useState<SEOSettings>(initialSEOSettings);

  // Modals & Notifications
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Initialize Dark Mode Class on html and body
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('apex_theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('apex_theme', 'light');
    }
  }, [darkMode]);

  // Language Change Handler
  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    localStorage.setItem('apex_lang', lang);
  };

  // Toast Notification Trigger
  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Fetch Full Portfolio Data from Server
  const fetchPortfolioData = async () => {
    try {
      const res = await fetch('/api/portfolio-data');
      if (res.ok) {
        const data = await res.json();
        if (data.profile) setProfile(data.profile);
        if (data.aboutCards) setAboutCards(data.aboutCards);
        if (data.projects) setProjects(data.projects);
        if (data.skills) setSkills(data.skills);
        if (data.experience) setExperience(data.experience);
        if (data.socialLinks) setSocialLinks(data.socialLinks);
        if (data.seo) setSeo(data.seo);
      }
    } catch (err) {
      console.warn('Using client-side static dataset fallback.', err);
    }
  };

  // Track Real-Time Visitor on page mount
  useEffect(() => {
    fetchPortfolioData();

    // Fire visitor telemetry
    fetch('/api/track-visitor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page: window.location.pathname || '/',
        referrer: document.referrer || 'Direct Visit',
        userAgent: navigator.userAgent,
        screenWidth: window.innerWidth,
      }),
    }).catch(() => {});
  }, []);

  // Smooth Navigation
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-blue-500 selection:text-white transition-colors duration-300`}>
      {/* Animated Entry Loading Screen */}
      <LoadingScreen onFinish={() => setLoading(false)} />

      {/* Navigation Bar */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        isDark={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        resumeUrl={profile.resumeUrl}
      />

      {/* Main Content Sections */}
      <main className="relative">
        {/* 1. Hero Section */}
        <Hero
          profile={profile}
          currentLang={currentLang}
          onNavigate={scrollToSection}
        />

        {/* 2. About Bento Cards Section */}
        <About
          aboutCards={aboutCards}
          currentLang={currentLang}
        />

        {/* 3. Filterable Skills Grid Section */}
        <Skills
          skills={skills}
          currentLang={currentLang}
        />

        {/* 4. Experience Timeline Section */}
        <Experience
          experiences={experience}
          currentLang={currentLang}
        />

        {/* 5. Projects Showcase Section */}
        <Projects
          projects={projects}
          currentLang={currentLang}
        />

        {/* 6. Live Statistics & Metrics Section */}
        <Statistics
          profile={profile}
          currentLang={currentLang}
        />

        {/* 7. Contact Section with Telegram Bot Dispatch */}
        <Contact
          currentLang={currentLang}
          socialLinks={socialLinks}
          onShowToast={addToast}
        />
      </main>

      {/* Footer with Clickable Contact Channels */}
      <Footer
        currentLang={currentLang}
        socialLinks={socialLinks}
        onNavigate={scrollToSection}
      />

      {/* Admin Panel Modal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        currentLang={currentLang}
        onRefreshData={fetchPortfolioData}
        onShowToast={addToast}
      />

      {/* Floating Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
