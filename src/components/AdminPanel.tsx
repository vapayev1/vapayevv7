import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  ShieldCheck,
  LayoutDashboard,
  FolderGit2,
  Mail,
  User,
  Layers,
  Share2,
  Settings,
  LogOut,
  X,
  Plus,
  Trash2,
  Edit2,
  Check,
  Eye,
  EyeOff,
  ExternalLink,
  Bot,
  Send,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  Globe,
  Monitor,
  Smartphone,
  Star,
  FileCode,
} from 'lucide-react';
import {
  AboutCard,
  AnalyticsRange,
  AnalyticsSummary,
  AppSettings,
  ContactMessage,
  Experience,
  Language,
  ProfileData,
  Project,
  SEOSettings,
  Skill,
  SocialLinks,
} from '../types';
import { translations } from '../i18n/translations';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onRefreshData: () => void;
  onShowToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  currentLang,
  onRefreshData,
  onShowToast,
}) => {
  const t = translations[currentLang];

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<
    'analytics' | 'projects' | 'messages' | 'profile' | 'skills' | 'socials' | 'settings'
  >('analytics');

  // Analytics State
  const [analyticsRange, setAnalyticsRange] = useState<AnalyticsRange>('7d');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsSummary | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState<boolean>(false);
  const [visitorLogSearch, setVisitorLogSearch] = useState<string>('');

  // Data Store States
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [aboutCards, setAboutCards] = useState<AboutCard[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [socials, setSocials] = useState<SocialLinks | null>(null);
  const [seo, setSeo] = useState<SEOSettings | null>(null);
  const [settings, setSettings] = useState<AppSettings>({
    telegramBotToken: '',
    telegramChatId: '',
    telegramEnabled: true,
    enablePublicStats: true,
  });

  // Project Modal State (Add / Edit)
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [testingTelegram, setTestingTelegram] = useState(false);

  // Check existing session
  useEffect(() => {
    const savedToken = localStorage.getItem('apex_admin_token');
    if (savedToken) {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch data when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
      loadAnalytics(analyticsRange);
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('apex_admin_token', data.token);
        onShowToast('success', 'Admin Authenticated', 'Successfully logged into Control Panel.');
      } else {
        setAuthError(data.error || t.admin.invalidPass);
      }
    } catch {
      setAuthError('Connection error. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('apex_admin_token');
    setPassword('');
    onShowToast('info', 'Logged Out', 'You have securely signed out.');
  };

  const loadAllData = async () => {
    try {
      const [dataRes, msgRes] = await Promise.all([
        fetch('/api/portfolio-data'),
        fetch('/api/admin/messages'),
      ]);

      const data = await dataRes.json();
      const msgs = await msgRes.json();

      setProfile(data.profile);
      setAboutCards(data.aboutCards || []);
      setProjects(data.projects || []);
      setSkills(data.skills || []);
      setExperience(data.experience || []);
      setSocials(data.socialLinks);
      setSeo(data.seo);
      setMessages(msgs || []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadAnalytics = async (range: AnalyticsRange) => {
    setAnalyticsLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?range=${range}`);
      const data = await res.json();
      setAnalyticsData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const handleRangeChange = (range: AnalyticsRange) => {
    setAnalyticsRange(range);
    loadAnalytics(range);
  };

  // Toggle Message Read
  const toggleMessageRead = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}/read`, { method: 'PATCH' });
      if (res.ok) {
        setMessages(
          messages.map((m) => (m.id === id ? { ...m, read: !m.read } : m))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Message
  const deleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMessages(messages.filter((m) => m.id !== id));
        onShowToast('success', 'Message Deleted', 'The message has been removed.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Project Save (Create or Update)
  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      const isNew = !projects.some((p) => p.id === editingProject.id);
      const url = isNew
        ? '/api/admin/projects'
        : `/api/admin/projects/${editingProject.id}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProject),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        if (isNew) {
          setProjects([data.project, ...projects]);
        } else {
          setProjects(
            projects.map((p) => (p.id === data.project.id ? data.project : p))
          );
        }
        setIsProjectModalOpen(false);
        setEditingProject(null);
        onRefreshData();
        onShowToast('success', 'Project Saved', 'Project changes have been published.');
      }
    } catch (err) {
      console.error(err);
      onShowToast('error', 'Error', 'Failed to save project.');
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project permanently?')) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
        onRefreshData();
        onShowToast('success', 'Project Deleted', 'Project has been removed.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Profile Save
  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, aboutCards }),
      });
      if (res.ok) {
        onRefreshData();
        onShowToast('success', 'Profile Updated', 'Personal details and About cards updated.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Socials Save
  const saveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socials) return;
    try {
      const res = await fetch('/api/admin/socials', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(socials),
      });
      if (res.ok) {
        onRefreshData();
        onShowToast('success', 'Social Links Updated', 'Contact and social handles saved.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Settings & SEO Save
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await Promise.all([
        fetch('/api/admin/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(settings),
        }),
        seo
          ? fetch('/api/admin/seo', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(seo),
            })
          : Promise.resolve(),
      ]);

      onShowToast('success', 'Settings Saved', 'SEO and Telegram Bot settings updated.');
    } catch (err) {
      console.error(err);
    }
  };

  // Test Telegram Bot
  const handleTestTelegram = async () => {
    setTestingTelegram(true);
    try {
      const res = await fetch('/api/admin/test-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: settings.telegramBotToken,
          chatId: settings.telegramChatId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onShowToast('success', 'Telegram Test Successful!', data.message);
      } else {
        onShowToast('error', 'Telegram Test Failed', data.error || 'Check Bot Token and Chat ID.');
      }
    } catch (err) {
      console.error(err);
      onShowToast('error', 'Network Error', 'Could not reach server.');
    } finally {
      setTestingTelegram(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="admin-panel-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-xl"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-6xl h-[92vh] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-zinc-900 dark:text-zinc-100"
      >
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">{t.admin.title}</h3>
              <p className="text-[11px] text-zinc-500">{t.admin.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.admin.logoutBtn}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Barrier or Admin Body */}
        {!isAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-6 bg-radial from-blue-600/5 via-transparent to-transparent">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold">{t.admin.loginTitle}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-6">
                {t.admin.loginSubtitle}
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.admin.passwordPlaceholder}
                    className="w-full px-4 py-3 text-sm rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-blue-500 focus:outline-none text-zinc-900 dark:text-white"
                  />
                  {authError && (
                    <span className="text-xs text-rose-500 mt-2 block font-medium">
                      {authError}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all"
                >
                  {t.admin.loginBtn}
                </button>
              </form>
            </motion.div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-56 p-3 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 flex md:flex-col gap-1 overflow-x-auto shrink-0">
              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'analytics'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{t.admin.tabs.analytics}</span>
              </button>

              <button
                onClick={() => setActiveTab('projects')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'projects'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <FolderGit2 className="w-4 h-4" />
                <span>{t.admin.tabs.projects}</span>
                <span className="ml-auto text-[10px] opacity-80">{projects.length}</span>
              </button>

              <button
                onClick={() => setActiveTab('messages')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'messages'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>{t.admin.tabs.messages}</span>
                {messages.filter((m) => !m.read).length > 0 && (
                  <span className="ml-auto px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {messages.filter((m) => !m.read).length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <User className="w-4 h-4" />
                <span>{t.admin.tabs.profile}</span>
              </button>

              <button
                onClick={() => setActiveTab('skills')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'skills'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{t.admin.tabs.skillsExp}</span>
              </button>

              <button
                onClick={() => setActiveTab('socials')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'socials'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Share2 className="w-4 h-4" />
                <span>{t.admin.tabs.socials}</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>{t.admin.tabs.settings}</span>
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
              {/* TAB 1: VISITOR ANALYTICS DASHBOARD */}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  {/* Top Bar: Time Range Selector */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold">Visitor Analytics & Traffic Metrics</h4>
                      <p className="text-xs text-zinc-500">
                        Real-time visitor logs, geography, platforms, and page views.
                      </p>
                    </div>

                    {/* Range Buttons */}
                    <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-x-auto max-w-full">
                      {(
                        [
                          { key: 'today', label: 'Today' },
                          { key: 'yesterday', label: 'Yesterday' },
                          { key: '7d', label: '7 Days' },
                          { key: '30d', label: '30 Days' },
                          { key: '3m', label: '3 Months' },
                          { key: '6m', label: '6 Months' },
                          { key: '1y', label: '1 Year' },
                          { key: 'all', label: 'All Time' },
                        ] as { key: AnalyticsRange; label: string }[]
                      ).map((r) => (
                        <button
                          key={r.key}
                          onClick={() => handleRangeChange(r.key)}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all whitespace-nowrap ${
                            analyticsRange === r.key
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Summary Metric Cards */}
                  {analyticsData && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <span className="text-xs text-zinc-500">Total Page Views</span>
                        <div className="text-2xl font-bold font-mono mt-1 text-blue-600 dark:text-blue-400">
                          {analyticsData.totalViews.toLocaleString()}
                        </div>
                        <span className="text-[10px] text-emerald-500 font-semibold">+18% vs prev</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <span className="text-xs text-zinc-500">Unique Visitors</span>
                        <div className="text-2xl font-bold font-mono mt-1 text-emerald-600 dark:text-emerald-400">
                          {analyticsData.uniqueVisitors.toLocaleString()}
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono">Unique IP sessions</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <span className="text-xs text-zinc-500">Avg Duration</span>
                        <div className="text-2xl font-bold font-mono mt-1 text-amber-500">
                          {analyticsData.avgDuration}
                        </div>
                        <span className="text-[10px] text-zinc-400">High engagement</span>
                      </div>

                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <span className="text-xs text-zinc-500">Bounce Rate</span>
                        <div className="text-2xl font-bold font-mono mt-1 text-purple-500">
                          {analyticsData.bounceRate}%
                        </div>
                        <span className="text-[10px] text-emerald-500 font-semibold">Low bounce</span>
                      </div>
                    </div>
                  )}

                  {/* Main TimeSeries Area Chart */}
                  {analyticsData && analyticsData.viewsChart && (
                    <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                        Page Views & Unique Visitors Over Time
                      </h5>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={analyticsData.viewsChart}>
                            <defs>
                              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                              </linearGradient>
                              <linearGradient id="colorUnique" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                            <XAxis dataKey="label" fontSize={11} stroke="#888888" />
                            <YAxis fontSize={11} stroke="#888888" />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#18181b',
                                borderColor: '#27272a',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '12px',
                              }}
                            />
                            <Legend />
                            <Area
                              type="monotone"
                              dataKey="views"
                              name="Total Views"
                              stroke="#3b82f6"
                              strokeWidth={2}
                              fillOpacity={1}
                              fill="url(#colorViews)"
                            />
                            <Area
                              type="monotone"
                              dataKey="unique"
                              name="Unique Visitors"
                              stroke="#10b981"
                              strokeWidth={2}
                              fillOpacity={1}
                              fill="url(#colorUnique)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Breakdown Grids: Top Pages, Devices, Browsers */}
                  {analyticsData && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Top Visited Pages */}
                      <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                          Most Visited Pages
                        </h5>
                        <div className="space-y-3">
                          {analyticsData.topPages.map((p, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex items-center justify-between text-xs font-mono">
                                <span className="truncate max-w-[180px] font-semibold">{p.page}</span>
                                <span>{p.views} views ({p.percentage}%)</span>
                              </div>
                              <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-blue-600 rounded-full"
                                  style={{ width: `${p.percentage}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Device Breakdown Pie */}
                      <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                          Device Distribution
                        </h5>
                        <div className="h-44 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={analyticsData.deviceBreakdown}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={65}
                                paddingAngle={3}
                              >
                                {analyticsData.deviceBreakdown.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="flex flex-wrap gap-2 text-[11px] mt-2 justify-center">
                          {analyticsData.deviceBreakdown.map((d, i) => (
                            <span key={i} className="flex items-center gap-1 text-zinc-500">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                              {d.name.split(' ')[0]}: {d.value}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Browser Breakdown Pie */}
                      <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
                          Browser Distribution
                        </h5>
                        <div className="h-44 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={analyticsData.browserBreakdown}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={65}
                                paddingAngle={3}
                              >
                                {analyticsData.browserBreakdown.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="flex flex-wrap gap-2 text-[11px] mt-2 justify-center">
                          {analyticsData.browserBreakdown.map((b, i) => (
                            <span key={i} className="flex items-center gap-1 text-zinc-500">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color }} />
                              {b.name}: {b.value}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* VISITOR LOG HISTORY TABLE */}
                  {analyticsData && (
                    <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Detailed Visitor Log History (IP, Geo, Device, Browser, OS, Referrer)
                        </h5>
                        <div className="relative w-full sm:w-64">
                          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={visitorLogSearch}
                            onChange={(e) => setVisitorLogSearch(e.target.value)}
                            placeholder="Filter IP, country, device..."
                            className="w-full pl-8 pr-3 py-1 text-xs rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400"
                          />
                        </div>
                      </div>

                      <div className="overflow-x-auto max-h-80 overflow-y-auto">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="sticky top-0 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 text-[10px] uppercase border-b border-zinc-200 dark:border-zinc-800">
                            <tr>
                              <th className="py-2 px-3">Date & Time</th>
                              <th className="py-2 px-3">IP Address</th>
                              <th className="py-2 px-3">Country & City</th>
                              <th className="py-2 px-3">Device</th>
                              <th className="py-2 px-3">Browser</th>
                              <th className="py-2 px-3">OS</th>
                              <th className="py-2 px-3">Referrer</th>
                              <th className="py-2 px-3">Page</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-800/50">
                            {analyticsData.visitorLogs
                              .filter((l) => {
                                const q = visitorLogSearch.toLowerCase();
                                return (
                                  l.ip.toLowerCase().includes(q) ||
                                  l.country.toLowerCase().includes(q) ||
                                  l.city.toLowerCase().includes(q) ||
                                  l.device.toLowerCase().includes(q) ||
                                  l.browser.toLowerCase().includes(q)
                                );
                              })
                              .map((log) => (
                                <tr key={log.id} className="hover:bg-blue-500/5">
                                  <td className="py-2 px-3 whitespace-nowrap text-zinc-500">
                                    {new Date(log.timestamp).toLocaleString('uz-UZ')}
                                  </td>
                                  <td className="py-2 px-3 font-semibold text-blue-600 dark:text-blue-400">
                                    {log.ip}
                                  </td>
                                  <td className="py-2 px-3">
                                    {log.city}, {log.country}
                                  </td>
                                  <td className="py-2 px-3">{log.device}</td>
                                  <td className="py-2 px-3">{log.browser}</td>
                                  <td className="py-2 px-3 text-purple-400">{log.os}</td>
                                  <td className="py-2 px-3 text-zinc-400 truncate max-w-[120px]">
                                    {log.referrer}
                                  </td>
                                  <td className="py-2 px-3 font-semibold text-zinc-700 dark:text-zinc-300">
                                    {log.page}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: PROJECTS MANAGEMENT */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold">Projects Management</h4>
                      <p className="text-xs text-zinc-500">
                        Add, edit, upload media, configure categories, tags, GitHub & Demo links.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setEditingProject({
                          id: '',
                          title: '',
                          description: '',
                          longDescription: '',
                          category: 'Full Stack',
                          tags: ['Next.js', 'TypeScript', 'Tailwind'],
                          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
                          videoUrl: '',
                          githubUrl: 'https://github.com/',
                          demoUrl: 'https://',
                          featured: false,
                          stars: 10,
                        });
                        setIsProjectModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Project</span>
                    </button>
                  </div>

                  {/* Projects List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex gap-4 items-start"
                      >
                        <img
                          src={proj.imageUrl}
                          alt={proj.title}
                          className="w-24 h-20 rounded-xl object-cover shrink-0 bg-zinc-950"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h5 className="text-sm font-bold truncate">{proj.title}</h5>
                            {proj.featured && (
                              <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500 text-[10px] font-bold">
                                Featured
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-blue-500 font-mono">{proj.category}</span>
                          <p className="text-xs text-zinc-500 truncate mt-1">{proj.description}</p>
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              onClick={() => {
                                setEditingProject(proj);
                                setIsProjectModalOpen(true);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-xs font-medium hover:text-blue-500 transition-colors flex items-center gap-1"
                            >
                              <Edit2 className="w-3 h-3" /> Edit
                            </button>
                            <button
                              onClick={() => deleteProject(proj.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-500 text-xs font-medium hover:bg-rose-500 hover:text-white transition-colors flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" /> Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT MESSAGES INBOX */}
              {activeTab === 'messages' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-base font-bold">Contact Messages Inbox</h4>
                    <p className="text-xs text-zinc-500">
                      Messages received from visitors, synced directly with Telegram Bot notifications.
                    </p>
                  </div>

                  {messages.length === 0 ? (
                    <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
                      <Mail className="w-10 h-10 text-zinc-400 mx-auto mb-2 opacity-50" />
                      <p className="text-sm text-zinc-500">No contact messages received yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-5 rounded-2xl border transition-all ${
                            msg.read
                              ? 'bg-zinc-50 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 opacity-80'
                              : 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500/30 shadow-md'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm">
                                {msg.firstName} {msg.lastName}
                              </span>
                              <a
                                href={`tel:${msg.phone}`}
                                className="text-xs font-mono text-blue-600 dark:text-blue-400 underline"
                              >
                                {msg.phone}
                              </a>
                            </div>

                            <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono">
                              <span>{new Date(msg.createdAt).toLocaleString('uz-UZ')}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-800">
                                {msg.device} • {msg.city || 'Direct'}
                              </span>
                            </div>
                          </div>

                          <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed bg-white/60 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 mb-3">
                            {msg.message}
                          </p>

                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                              <a
                                href={`tel:${msg.phone}`}
                                className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-500 hover:text-white transition-colors"
                              >
                                Call Phone
                              </a>
                              <a
                                href={`https://t.me/${msg.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold hover:bg-sky-500 hover:text-white transition-colors"
                              >
                                Telegram Reply
                              </a>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => toggleMessageRead(msg.id)}
                                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                title={msg.read ? 'Mark Unread' : 'Mark Read'}
                              >
                                {msg.read ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-blue-500" />}
                              </button>
                              <button
                                onClick={() => deleteMessage(msg.id)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                                title="Delete Message"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PROFILE & ABOUT CARDS */}
              {activeTab === 'profile' && profile && (
                <form onSubmit={saveProfile} className="space-y-6 max-w-3xl">
                  <div>
                    <h4 className="text-base font-bold">Personal Profile & About Cards</h4>
                    <p className="text-xs text-zinc-500">
                      Update your name, headline, bio, experience counters, resume URL, and the 4 About Bento cards.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Role Title</label>
                      <input
                        type="text"
                        value={profile.roleTitle}
                        onChange={(e) => setProfile({ ...profile, roleTitle: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Headline</label>
                    <input
                      type="text"
                      value={profile.headline}
                      onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Experience (Years)</label>
                      <input
                        type="number"
                        value={profile.experienceYears}
                        onChange={(e) => setProfile({ ...profile, experienceYears: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Completed Projects</label>
                      <input
                        type="number"
                        value={profile.completedProjects}
                        onChange={(e) => setProfile({ ...profile, completedProjects: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Happy Clients</label>
                      <input
                        type="number"
                        value={profile.happyClients}
                        onChange={(e) => setProfile({ ...profile, happyClients: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Telegram Speed</label>
                      <input
                        type="text"
                        value={profile.telegramResponseTime}
                        onChange={(e) => setProfile({ ...profile, telegramResponseTime: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Resume / CV Link</label>
                    <input
                      type="text"
                      value={profile.resumeUrl}
                      onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                      placeholder="https://drive.google.com/... or /resume.pdf"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  {/* 4 About Bento Cards Editor */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <h5 className="text-xs font-bold uppercase tracking-wider mb-3">4 About Bento Cards</h5>
                    <div className="space-y-4">
                      {aboutCards.map((card, idx) => (
                        <div
                          key={card.id || idx}
                          className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold">Card #{idx + 1} ({card.badge})</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                const newCards = [...aboutCards];
                                newCards[idx].title = e.target.value;
                                setAboutCards(newCards);
                              }}
                              placeholder="Title"
                              className="px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
                            />
                            <input
                              type="text"
                              value={card.statNumber || ''}
                              onChange={(e) => {
                                const newCards = [...aboutCards];
                                newCards[idx].statNumber = e.target.value;
                                setAboutCards(newCards);
                              }}
                              placeholder="Stat Number (e.g. 99.98%)"
                              className="px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={card.description}
                            onChange={(e) => {
                              const newCards = [...aboutCards];
                              newCards[idx].description = e.target.value;
                              setAboutCards(newCards);
                            }}
                            className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-all"
                  >
                    Save Profile & Cards
                  </button>
                </form>
              )}

              {/* TAB 5: SKILLS & EXPERIENCE */}
              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-base font-bold">Skills & Career Experience</h4>
                    <p className="text-xs text-zinc-500">
                      Manage tech stack proficiencies and work timeline positions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Skills list */}
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <h5 className="text-xs font-bold uppercase mb-3">Skills List ({skills.length})</h5>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        {skills.map((s, idx) => (
                          <div
                            key={s.id || idx}
                            className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs"
                          >
                            <div>
                              <span className="font-bold">{s.name}</span>
                              <span className="text-[10px] text-zinc-400 block">{s.category} • {s.yearsExp} yrs</span>
                            </div>
                            <span className="font-mono font-bold text-blue-500">{s.proficiency}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Experience list */}
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <h5 className="text-xs font-bold uppercase mb-3">Experience Timeline ({experience.length})</h5>
                      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                        {experience.map((exp, idx) => (
                          <div
                            key={exp.id || idx}
                            className="p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between font-bold">
                              <span>{exp.role}</span>
                              <span className="text-[10px] text-zinc-400">{exp.period}</span>
                            </div>
                            <div className="text-blue-500">{exp.company}</div>
                            <p className="text-zinc-500 text-[11px] line-clamp-2">{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: SOCIAL LINKS & CONTACT DETAILS */}
              {activeTab === 'socials' && socials && (
                <form onSubmit={saveSocials} className="space-y-4 max-w-xl">
                  <div>
                    <h4 className="text-base font-bold">Social Links & Direct Contacts</h4>
                    <p className="text-xs text-zinc-500">
                      Configure URLs and handles for all 5 footer channels (Phone, Telegram, Instagram, GitHub, Email).
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone (with country code)</label>
                    <input
                      type="text"
                      value={socials.phone}
                      onChange={(e) => setSocials({ ...socials, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Telegram Profile URL</label>
                    <input
                      type="text"
                      value={socials.telegram}
                      onChange={(e) => setSocials({ ...socials, telegram: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={socials.instagram}
                      onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">GitHub Profile URL</label>
                    <input
                      type="text"
                      value={socials.github}
                      onChange={(e) => setSocials({ ...socials, github: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={socials.email}
                      onChange={(e) => setSocials({ ...socials, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-all"
                  >
                    Save Social Links
                  </button>
                </form>
              )}

              {/* TAB 7: SEO & TELEGRAM SETTINGS */}
              {activeTab === 'settings' && (
                <form onSubmit={saveSettings} className="space-y-6 max-w-2xl">
                  <div>
                    <h4 className="text-base font-bold">SEO & Telegram Bot Configuration</h4>
                    <p className="text-xs text-zinc-500">
                      Configure Telegram notifications and Search Engine Optimization settings.
                    </p>
                  </div>

                  {/* Telegram Bot Card */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/30 space-y-4">
                    <div className="flex items-center gap-2">
                      <Bot className="w-5 h-5 text-blue-500" />
                      <h5 className="text-sm font-bold">Telegram Bot Instant Notifications</h5>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Enter your Telegram Bot Token (from @BotFather) and your Chat ID (from @userinfobot).
                      When visitors send a message on the Contact form, it will be delivered immediately to your Telegram.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Telegram Bot Token</label>
                        <input
                          type="text"
                          value={settings.telegramBotToken}
                          onChange={(e) => setSettings({ ...settings, telegramBotToken: e.target.value })}
                          placeholder="e.g. 7123456789:AAH..."
                          className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">Telegram Chat ID</label>
                        <input
                          type="text"
                          value={settings.telegramChatId}
                          onChange={(e) => setSettings({ ...settings, telegramChatId: e.target.value })}
                          placeholder="e.g. 123456789"
                          className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.telegramEnabled}
                          onChange={(e) => setSettings({ ...settings, telegramEnabled: e.target.checked })}
                          className="rounded text-blue-600"
                        />
                        <span>Enable Real-time Telegram Notifications</span>
                      </label>

                      <button
                        type="button"
                        onClick={handleTestTelegram}
                        disabled={testingTelegram || !settings.telegramBotToken || !settings.telegramChatId}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
                      >
                        <Send className="w-3 h-3" />
                        <span>{testingTelegram ? 'Testing...' : 'Send Test Ping'}</span>
                      </button>
                    </div>
                  </div>

                  {/* SEO Settings */}
                  {seo && (
                    <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                      <h5 className="text-xs font-bold uppercase tracking-wider">SEO & Open Graph Meta</h5>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Meta Title</label>
                        <input
                          type="text"
                          value={seo.metaTitle}
                          onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">Meta Description</label>
                        <textarea
                          rows={2}
                          value={seo.metaDescription}
                          onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">Keywords</label>
                        <input
                          type="text"
                          value={seo.keywords}
                          onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-all"
                  >
                    Save All Settings
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Project Edit / Add Modal */}
        <AnimatePresence>
          {isProjectModalOpen && editingProject && (
            <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
              <motion.form
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={saveProject}
                className="w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <h4 className="text-base font-bold">
                    {editingProject.id ? 'Edit Project' : 'Add New Project'}
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setIsProjectModalOpen(false);
                      setEditingProject(null);
                    }}
                    className="p-1 text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Title *</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as Project['category'],
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    >
                      <option value="Full Stack">Full Stack</option>
                      <option value="Mobile & AI">Mobile & AI</option>
                      <option value="FinTech">FinTech</option>
                      <option value="SaaS & E-commerce">SaaS & E-commerce</option>
                      <option value="DevOps">DevOps</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Short Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={editingProject.description}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Detailed Description</label>
                  <textarea
                    rows={3}
                    value={editingProject.longDescription || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, longDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Cover Image URL</label>
                    <input
                      type="text"
                      value={editingProject.imageUrl}
                      onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Video URL (Optional)</label>
                    <input
                      type="text"
                      value={editingProject.videoUrl || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, videoUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">GitHub Repo URL</label>
                    <input
                      type="text"
                      value={editingProject.githubUrl}
                      onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Live Demo URL</label>
                    <input
                      type="text"
                      value={editingProject.demoUrl}
                      onChange={(e) => setEditingProject({ ...editingProject, demoUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Technologies (comma separated)</label>
                  <input
                    type="text"
                    value={editingProject.tags.join(', ')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        tags: e.target.value.split(',').map((s) => s.trim()),
                      })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="featured-checkbox"
                    checked={editingProject.featured}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, featured: e.target.checked })
                    }
                    className="rounded text-blue-600"
                  />
                  <label htmlFor="featured-checkbox" className="text-xs font-medium cursor-pointer">
                    Mark as Featured Project
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProjectModalOpen(false);
                      setEditingProject(null);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md"
                  >
                    Save Project
                  </button>
                </div>
              </motion.form>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
