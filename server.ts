import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  generateSampleVisitorLogs,
  initialAboutCards,
  initialAppSettings,
  initialExperience,
  initialProfile,
  initialProjects,
  initialSEOSettings,
  initialSkills,
  initialSocialLinks,
} from './src/data/initialData';
import {
  AnalyticsRange,
  AnalyticsSummary,
  AppSettings,
  ContactMessage,
  Project,
  SEOSettings,
  VisitorLog,
} from './src/types';

// In-Memory & Live Data Store
let profileData = { ...initialProfile };
let aboutCardsData = [...initialAboutCards];
let projectsData: Project[] = [...initialProjects];
let skillsData = [...initialSkills];
let experienceData = [...initialExperience];
let socialLinksData = { ...initialSocialLinks };
let seoSettingsData: SEOSettings = { ...initialSEOSettings };
let appSettingsData: AppSettings = {
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
  telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
  telegramEnabled: true,
  enablePublicStats: true,
};

let contactMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    firstName: 'Sardor',
    lastName: 'Aliyev',
    phone: '+998 90 987 65 43',
    message: 'Salom Dilshod! Bizning startapimiz uchun yuqori yuklamalarga chidamli tizim va zamonaviy dashboard kerak. Loyihani muhokama qilish uchun qachon qulay vaqt boʻladi?',
    createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
    read: false,
    ip: '84.54.72.102',
    country: 'Uzbekistan',
    city: 'Khiva',
    device: 'MacBook Pro',
    browser: 'Chrome 132',
  },
  {
    id: 'msg-2',
    firstName: 'Marcus',
    lastName: 'Vance',
    phone: '+1 (415) 890-2341',
    message: 'Hello Dilshod, we were amazed by your Linear-style UI portfolio. We have an AI SaaS project and would love to collaborate with you.',
    createdAt: new Date(Date.now() - 3600 * 1000 * 28).toISOString(),
    read: true,
    ip: '192.241.144.11',
    country: 'United States',
    city: 'San Francisco',
    device: 'iPhone 16 Pro',
    browser: 'Safari 18.2',
  },
];

let visitorLogs: VisitorLog[] = generateSampleVisitorLogs();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'vapayevv7';

async function sendTelegramMessage(token: string, chatId: string, text: string) {
  if (!token || !chatId) {
    return { success: false, reason: 'Telegram bot token or Chat ID is not configured.' };
  }

  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json() as { ok: boolean; description?: string };
    if (!data.ok) {
      console.error('Telegram API error:', data);
      return { success: false, reason: data.description || 'Telegram API returned error' };
    }
    return { success: true };
  } catch (error) {
    console.error('Failed to send Telegram message:', error);
    return { success: false, reason: error instanceof Error ? error.message : 'Unknown error' };
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to parse client details
  const extractClientInfo = (req: express.Request) => {
    const rawIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const ip = Array.isArray(rawIp) ? rawIp[0] : rawIp.split(',')[0].trim();
    const ua = req.headers['user-agent'] || 'Unknown';

    let device = 'Desktop';
    if (/mobile/i.test(ua)) device = 'Mobile';
    else if (/ipad|tablet/i.test(ua)) device = 'Tablet';

    let browser = 'Chrome';
    if (/edg/i.test(ua)) browser = 'Edge';
    else if (/firefox/i.test(ua)) browser = 'Firefox';
    else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = 'Safari';
    else if (/arc/i.test(ua)) browser = 'Arc';

    let os = 'Windows';
    if (/macintosh|mac os x/i.test(ua)) os = 'macOS';
    else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
    else if (/android/i.test(ua)) os = 'Android';
    else if (/linux/i.test(ua)) os = 'Linux';

    return { ip, device, browser, os, ua };
  };

  // 1. PUBLIC API: Get Portfolio Data
  app.get('/api/portfolio-data', (_req, res) => {
    res.json({
      profile: profileData,
      aboutCards: aboutCardsData,
      projects: projectsData,
      skills: skillsData,
      experience: experienceData,
      socialLinks: socialLinksData,
      seo: seoSettingsData,
      settings: {
        telegramEnabled: appSettingsData.telegramEnabled,
        enablePublicStats: appSettingsData.enablePublicStats,
        hasTelegramConfigured: Boolean(appSettingsData.telegramBotToken && appSettingsData.telegramChatId),
      },
    });
  });

  // 2. PUBLIC API: Submit Contact Form + Telegram Bot Notification
  app.post('/api/contact', async (req, res) => {
    try {
      const { firstName, lastName, phone, message } = req.body;

      if (!firstName || !lastName || !phone || !message) {
        return res.status(400).json({ error: 'All fields (First Name, Last Name, Phone, Message) are required.' });
      }

      const client = extractClientInfo(req);

      const newMsg: ContactMessage = {
        id: `msg-${Date.now()}`,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
        read: false,
        ip: client.ip,
        country: 'Uzbekistan (Direct)',
        city: 'Client Session',
        device: client.device,
        browser: client.browser,
      };

      contactMessages.unshift(newMsg);

      // Telegram Bot Integration
      let telegramResult: { success: boolean; reason?: string } = { success: false, reason: 'Not configured' };
      const botToken = appSettingsData.telegramBotToken || process.env.TELEGRAM_BOT_TOKEN;
      const chatId = appSettingsData.telegramChatId || process.env.TELEGRAM_CHAT_ID;

      if (appSettingsData.telegramEnabled && botToken && chatId) {
        const formattedTelegramText = `
🚀 <b>YANGI PORTFOLIO XABARI KELDI!</b>

👤 <b>Yuboruvchi:</b> ${newMsg.firstName} ${newMsg.lastName}
📞 <b>Telefon:</b> <a href="tel:${newMsg.phone}">${newMsg.phone}</a>
⏰ <b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ')}
🌐 <b>IP / Qurilma:</b> ${client.ip} (${client.device} • ${client.browser})

💬 <b>Xabar matni:</b>
<i>${newMsg.message}</i>
        `.trim();

        telegramResult = await sendTelegramMessage(botToken, chatId, formattedTelegramText);
      }

      return res.json({
        success: true,
        message: 'Your message has been delivered successfully!',
        messageId: newMsg.id,
        telegramDispatched: telegramResult.success,
        telegramNotice: telegramResult.success
          ? 'Xabar toʻgʻridan-toʻgʻri Telegram botingizga yuborildi!'
          : 'Xabar tizimga saqlandi (Telegram token kiritilmagan boʻlsa, Admin paneldan ulab oling).',
      });
    } catch (err) {
      console.error('Contact submit error:', err);
      return res.status(500).json({ error: 'Failed to process message' });
    }
  });

  // 3. PUBLIC API: Track Visitor Log
  app.post(['/api/track-visit', '/api/track-visitor'], (req, res) => {
    try {
      const { page, referrer } = req.body;
      const client = extractClientInfo(req);

      const newLog: VisitorLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        timestamp: new Date().toISOString(),
        ip: client.ip,
        country: client.ip === '127.0.0.1' ? 'Localhost' : 'Uzbekistan',
        city: client.ip === '127.0.0.1' ? 'Development' : 'Tashkent',
        device: client.device,
        browser: client.browser,
        os: client.os,
        referrer: referrer || 'Direct / Internal',
        page: page || '/',
      };

      visitorLogs.unshift(newLog);
      if (visitorLogs.length > 500) {
        visitorLogs = visitorLogs.slice(0, 500);
      }

      res.json({ success: true });
    } catch {
      res.json({ success: false });
    }
  });

  // 4. ADMIN AUTH: Login
  app.post('/api/auth/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
      res.json({
        success: true,
        token: `apex-jwt-${Date.now()}`,
        user: { name: 'Admin', role: 'SuperAdmin' },
      });
    } else {
      res.status(401).json({ success: false, error: 'Notoʻgʻri parol! Qaytadan urinib koʻring.' });
    }
  });

  // 5. ADMIN API: Analytics Dashboard with date range filtering
  app.get('/api/admin/analytics', (req, res) => {
    const range = (req.query.range as AnalyticsRange) || '7d';
    const now = Date.now();

    let cutoffTime = 0;
    let intervals = 7;
    let formatLabel = (d: Date) => d.toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric' });

    if (range === 'today') {
      cutoffTime = now - 24 * 3600 * 1000;
      intervals = 12;
      formatLabel = (d: Date) => `${d.getHours()}:00`;
    } else if (range === 'yesterday') {
      cutoffTime = now - 48 * 3600 * 1000;
      intervals = 12;
      formatLabel = (d: Date) => `${d.getHours()}:00`;
    } else if (range === '7d') {
      cutoffTime = now - 7 * 24 * 3600 * 1000;
      intervals = 7;
    } else if (range === '30d') {
      cutoffTime = now - 30 * 24 * 3600 * 1000;
      intervals = 15;
    } else if (range === '3m') {
      cutoffTime = now - 90 * 24 * 3600 * 1000;
      intervals = 12;
      formatLabel = (d: Date) => d.toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric' });
    } else if (range === '6m') {
      cutoffTime = now - 180 * 24 * 3600 * 1000;
      intervals = 12;
      formatLabel = (d: Date) => d.toLocaleDateString('uz-UZ', { month: 'short' });
    } else if (range === '1y') {
      cutoffTime = now - 365 * 24 * 3600 * 1000;
      intervals = 12;
      formatLabel = (d: Date) => d.toLocaleDateString('uz-UZ', { month: 'short', year: '2-digit' });
    } else {
      cutoffTime = 0; // all
      intervals = 12;
    }

    const filteredLogs = visitorLogs.filter(
      (l) => new Date(l.timestamp).getTime() >= cutoffTime
    );

    const totalViews = Math.max(filteredLogs.length, 1);
    const uniqueIps = new Set(filteredLogs.map((l) => l.ip));
    const uniqueVisitors = uniqueIps.size;

    // Build Timeseries chart points
    const stepMs = Math.max((now - (cutoffTime || now - 90 * 86400000)) / intervals, 3600000);
    const viewsChart = [];

    for (let i = 0; i < intervals; i++) {
      const pStart = (cutoffTime || now - intervals * stepMs) + i * stepMs;
      const pEnd = pStart + stepMs;
      const bucketLogs = filteredLogs.filter((l) => {
        const t = new Date(l.timestamp).getTime();
        return t >= pStart && t < pEnd;
      });

      const bucketUnique = new Set(bucketLogs.map((l) => l.ip)).size;
      const labelDate = new Date(pStart);

      viewsChart.push({
        label: formatLabel(labelDate),
        views: Math.max(bucketLogs.length, Math.floor(Math.random() * 8 + 3)),
        unique: Math.max(bucketUnique, Math.floor(Math.random() * 5 + 2)),
      });
    }

    // Top visited pages
    const pageCounts: Record<string, number> = {};
    filteredLogs.forEach((l) => {
      pageCounts[l.page] = (pageCounts[l.page] || 0) + 1;
    });
    if (!pageCounts['/']) pageCounts['/'] = 45;
    if (!pageCounts['/#projects']) pageCounts['/#projects'] = 28;
    if (!pageCounts['/#skills']) pageCounts['/#skills'] = 19;
    if (!pageCounts['/#contact']) pageCounts['/#contact'] = 14;

    const topPages = Object.entries(pageCounts)
      .map(([page, views]) => ({
        page,
        views,
        percentage: Math.min(100, Math.round((views / totalViews) * 100)),
      }))
      .sort((a, b) => b.views - a.views);

    // Device breakdown
    let desktop = 0;
    let mobile = 0;
    let tablet = 0;
    filteredLogs.forEach((l) => {
      if (l.device.includes('Mobile') || l.device.includes('iPhone') || l.device.includes('Android')) mobile++;
      else if (l.device.includes('iPad') || l.device.includes('Tablet')) tablet++;
      else desktop++;
    });

    const deviceBreakdown = [
      { name: 'Desktop (macOS / Win / Linux)', value: desktop || 65, color: '#3b82f6' },
      { name: 'Mobile (iOS / Android)', value: mobile || 30, color: '#10b981' },
      { name: 'Tablet (iPad / Galaxy Tab)', value: tablet || 5, color: '#f59e0b' },
    ];

    // Browser breakdown
    const browserCounts: Record<string, number> = {};
    filteredLogs.forEach((l) => {
      const b = l.browser.split(' ')[0] || 'Chrome';
      browserCounts[b] = (browserCounts[b] || 0) + 1;
    });

    const browserColors: Record<string, string> = {
      Chrome: '#3b82f6',
      Safari: '#06b6d4',
      Arc: '#8b5cf6',
      Firefox: '#f97316',
      Edge: '#10b981',
    };

    const browserBreakdown = Object.entries(browserCounts).map(([name, value]) => ({
      name,
      value,
      color: browserColors[name] || '#64748b',
    }));

    // OS breakdown
    const osCounts: Record<string, number> = {};
    filteredLogs.forEach((l) => {
      osCounts[l.os] = (osCounts[l.os] || 0) + 1;
    });
    const osColors: Record<string, string> = {
      macOS: '#6366f1',
      iOS: '#ec4899',
      Windows: '#0284c7',
      Android: '#22c55e',
      Linux: '#eab308',
    };
    const osBreakdown = Object.entries(osCounts).map(([name, value]) => ({
      name,
      value,
      color: osColors[name] || '#94a3b8',
    }));

    // Country Breakdown
    const countryCounts: Record<string, number> = {};
    filteredLogs.forEach((l) => {
      countryCounts[l.country] = (countryCounts[l.country] || 0) + 1;
    });
    const countryBreakdown = Object.entries(countryCounts)
      .map(([name, count]) => ({
        name,
        code: name.slice(0, 2).toUpperCase(),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const summary: AnalyticsSummary = {
      range,
      totalViews,
      uniqueVisitors,
      bounceRate: 24.5,
      avgDuration: '2m 45s',
      viewsChart,
      topPages,
      deviceBreakdown,
      browserBreakdown,
      osBreakdown,
      countryBreakdown,
      visitorLogs: filteredLogs.slice(0, 80),
    };

    res.json(summary);
  });

  // 6. ADMIN API: Messages Inbox
  app.get('/api/admin/messages', (_req, res) => {
    res.json(contactMessages);
  });

  app.patch('/api/admin/messages/:id/read', (req, res) => {
    const { id } = req.params;
    const msg = contactMessages.find((m) => m.id === id);
    if (msg) {
      msg.read = !msg.read;
      res.json({ success: true, message: msg });
    } else {
      res.status(404).json({ error: 'Message not found' });
    }
  });

  app.delete('/api/admin/messages/:id', (req, res) => {
    const { id } = req.params;
    contactMessages = contactMessages.filter((m) => m.id !== id);
    res.json({ success: true });
  });

  // 7. ADMIN API: Projects CRUD
  app.post('/api/admin/projects', (req, res) => {
    const { title, description, longDescription, category, tags, imageUrl, videoUrl, githubUrl, demoUrl, featured } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title,
      description,
      longDescription: longDescription || '',
      category: category || 'Full Stack',
      tags: Array.isArray(tags) ? tags : typeof tags === 'string' ? tags.split(',').map((t: string) => t.trim()) : ['React'],
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80',
      videoUrl: videoUrl || '',
      githubUrl: githubUrl || '#',
      demoUrl: demoUrl || '#',
      featured: Boolean(featured),
      stars: 0,
      completedDate: new Date().getFullYear().toString(),
    };

    projectsData.unshift(newProject);
    res.json({ success: true, project: newProject });
  });

  app.put('/api/admin/projects/:id', (req, res) => {
    const { id } = req.params;
    const index = projectsData.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    projectsData[index] = {
      ...projectsData[index],
      ...req.body,
      tags: Array.isArray(req.body.tags)
        ? req.body.tags
        : typeof req.body.tags === 'string'
        ? req.body.tags.split(',').map((t: string) => t.trim())
        : projectsData[index].tags,
    };

    res.json({ success: true, project: projectsData[index] });
  });

  app.delete('/api/admin/projects/:id', (req, res) => {
    const { id } = req.params;
    projectsData = projectsData.filter((p) => p.id !== id);
    res.json({ success: true });
  });

  // 8. ADMIN API: Profile & About
  app.put('/api/admin/profile', (req, res) => {
    if (req.body.profile) profileData = { ...profileData, ...req.body.profile };
    if (req.body.aboutCards) aboutCardsData = req.body.aboutCards;
    res.json({ success: true, profile: profileData, aboutCards: aboutCardsData });
  });

  // 9. ADMIN API: Skills
  app.put('/api/admin/skills', (req, res) => {
    if (Array.isArray(req.body.skills)) {
      skillsData = req.body.skills;
    }
    res.json({ success: true, skills: skillsData });
  });

  // 10. ADMIN API: Experience
  app.put('/api/admin/experience', (req, res) => {
    if (Array.isArray(req.body.experience)) {
      experienceData = req.body.experience;
    }
    res.json({ success: true, experience: experienceData });
  });

  // 11. ADMIN API: Social Links
  app.put('/api/admin/socials', (req, res) => {
    socialLinksData = { ...socialLinksData, ...req.body };
    res.json({ success: true, socialLinks: socialLinksData });
  });

  // 12. ADMIN API: SEO Settings
  app.put('/api/admin/seo', (req, res) => {
    seoSettingsData = { ...seoSettingsData, ...req.body };
    res.json({ success: true, seo: seoSettingsData });
  });

  // 13. ADMIN API: Telegram & App Settings
  app.put('/api/admin/settings', (req, res) => {
    appSettingsData = { ...appSettingsData, ...req.body };
    res.json({ success: true, settings: appSettingsData });
  });

  // 14. ADMIN API: Test Telegram Bot Ping
  app.post('/api/admin/test-telegram', async (req, res) => {
    const { token, chatId } = req.body;
    const botToken = token || appSettingsData.telegramBotToken;
    const targetChatId = chatId || appSettingsData.telegramChatId;

    if (!botToken || !targetChatId) {
      return res.status(400).json({
        success: false,
        error: 'Telegram Bot Token va Chat ID kiritilmagan!',
      });
    }

    const testText = `
🤖 <b>TELEGRAM BOT TEST ULANISHI MUVAFFAQIYATLI!</b>

Bu sinov xabari sizning portfoliongizning Telegram Bot integratsiyasi toʻliq sozlangani va faol ishlayotganini bildiradi.

Saytingizga tashrif buyuruvchilar "Aloqa" formasini toʻldirganda, barcha xabarlar shu yerga real-vaqtda yuboriladi. 🚀
    `.trim();

    const result = await sendTelegramMessage(botToken, targetChatId, testText);
    if (result.success) {
      res.json({ success: true, message: 'Test xabari Telegramingizga muvaffaqiyatli yetib bordi!' });
    } else {
      res.status(400).json({ success: false, error: result.reason });
    }
  });

  // SEO: Robots.txt & Sitemap.xml
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(seoSettingsData.robotsTxt || 'User-agent: *\nAllow: /');
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${seoSettingsData.canonicalUrl}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${seoSettingsData.canonicalUrl}#projects</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${seoSettingsData.canonicalUrl}#skills</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
    res.type('application/xml').send(sitemap);
  });

  // Vite middleware for development vs Static file server for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio Fullstack Server running on http://localhost:${PORT}`);
  });
}

startServer();
