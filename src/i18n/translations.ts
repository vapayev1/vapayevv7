import { Language } from '../types';

export interface Translations {
  nav: {
    home: string;
    about: string;
    skills: string;
    experience: string;
    projects: string;
    statistics: string;
    contact: string;
    resume: string;
    admin: string;
  };
  hero: {
    statusAvailable: string;
    greeting: string;
    role: string;
    subtitle: string;
    ctaProjects: string;
    ctaContact: string;
    downloadCv: string;
    yearsExp: string;
    completedProjects: string;
    clientSatisfaction: string;
    techStack: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card1Badge: string;
    card2Title: string;
    card2Desc: string;
    card2Badge: string;
    card3Title: string;
    card3Desc: string;
    card3Badge: string;
    card4Title: string;
    card4Desc: string;
    card4Badge: string;
    readMore: string;
  };
  skills: {
    badge: string;
    title: string;
    subtitle: string;
    all: string;
    frontend: string;
    backend: string;
    cloudDb: string;
    mobileAi: string;
    toolsDevops: string;
    proficiency: string;
    years: string;
  };
  experience: {
    badge: string;
    title: string;
    subtitle: string;
    present: string;
    keyAchievements: string;
    technologiesUsed: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    all: string;
    featured: string;
    liveDemo: string;
    githubRepo: string;
    viewDetails: string;
    searchPlaceholder: string;
    noProjectsFound: string;
    filterByCategory: string;
  };
  statistics: {
    badge: string;
    title: string;
    subtitle: string;
    expYears: string;
    completedProjects: string;
    happyClients: string;
    commitsStars: string;
    telegramSpeed: string;
    liveDataBadge: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    message: string;
    placeholderFirstName: string;
    placeholderLastName: string;
    placeholderPhone: string;
    placeholderMessage: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successMessage: string;
    telegramNotice: string;
    directContactTitle: string;
    sendAnother: string;
    quickResponse: string;
    errors: {
      required: string;
      invalidPhone: string;
      tooShort: string;
    };
  };
  footer: {
    bio: string;
    quickLinks: string;
    connectTitle: string;
    rightsReserved: string;
    designedWith: string;
    backToTop: string;
  };
  admin: {
    title: string;
    subtitle: string;
    loginTitle: string;
    loginSubtitle: string;
    passwordPlaceholder: string;
    loginBtn: string;
    logoutBtn: string;
    invalidPass: string;
    tabs: {
      analytics: string;
      projects: string;
      messages: string;
      profile: string;
      skillsExp: string;
      socials: string;
      settings: string;
    };
  };
}

export const translations: Record<Language, Translations> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      about: 'Haqimda',
      skills: 'Koʻnikmalar',
      experience: 'Tajriba',
      projects: 'Loyihalarim',
      statistics: 'Statistika',
      contact: 'Aloqa',
      resume: 'Rezyume',
      admin: 'Admin Panel',
    },
    hero: {
      statusAvailable: 'Yangi loyihalar uchun ochiq',
      greeting: "Salom, men",
      role: 'Senior Full Stack & Cloud Muhandis',
      subtitle: 'Apple, Linear va Stripe darajasidagi yuqori sifatli, tezkor, xavfsiz va zamonaviy web hamda mobil ilovalar yarataman.',
      ctaProjects: "Loyihalarni ko'rish",
      ctaContact: "Bog'lanish",
      downloadCv: "Rezyumeni yuklash (CV)",
      yearsExp: "Yillik tajriba",
      completedProjects: "Muvaffaqiyatli loyiha",
      clientSatisfaction: "Mijozlar mamnunligi",
      techStack: "Asosiy texnologiyalar",
    },
    about: {
      badge: "Men haqimda",
      title: "Zamonaviy raqamli mahsulotlar yaratish falsafam",
      subtitle: "Har bir piksel va kod satri orqali yuqori unumdorlik, xavfsizlik va mukammal foydalanuvchi tajribasini ta'minlayman.",
      card1Title: "Toza arxitektura va kod",
      card1Desc: "Masshtablanuvchi microservices, Clean Architecture va qat'iy TypeScript tiplari orqali ishonchli tizimlar.",
      card1Badge: "Arxitektura",
      card2Title: "Yuqori tezlik va unumdorlik",
      card2Desc: "99+ PageSpeed ballari, Server-Side Rendering va Edge Network optimizatsiyasi bilan chaqmoqdek tez ishlash.",
      card2Badge: "Performance",
      card3Title: "Apple va Linear darajasidagi dizayn",
      card3Desc: "Framer Motion animatsiyalari, nozik glassmorphism effektlari va foydalanuvchi uchun intuitiv UX.",
      card3Badge: "UI/UX Craft",
      card4Title: "Cloud, DevOps va AI integratsiya",
      card4Desc: "Docker, Kubernetes, CI/CD avtomatizatsiyasi hamda Gemini va LLM sun'iy intellekt xizmatlari integratsiyasi.",
      card4Badge: "DevOps & AI",
      readMore: "Batafsil o'qish",
    },
    skills: {
      badge: "Ko'nikmalar",
      title: "Mening texnologik arsenalim",
      subtitle: "Frontend dan Cloud infratuzilmagacha bo'lgan barcha zamonaviy asboblar va frameworklar.",
      all: "Barchasi",
      frontend: "Frontend",
      backend: "Backend & API",
      cloudDb: "Cloud & Database",
      mobileAi: "Mobil & AI",
      toolsDevops: "DevOps & Tools",
      proficiency: "Daraja",
      years: "yil tajriba",
    },
    experience: {
      badge: "Faoliyat yo'li",
      title: "Ish tajribasi va martaba bosqichlari",
      subtitle: "Xalqaro IT kompaniyalar va yirik loyihalardagi yetakchi muhandislik amaliyotim.",
      present: "Hozirgacha",
      keyAchievements: "Asosiy yutuqlar va natijalar:",
      technologiesUsed: "Foydalanilgan texnologiyalar:",
    },
    projects: {
      badge: "Portfolio",
      title: "Mening sara loyihalarim",
      subtitle: "Zamonaviy arxitektura, yuqori yuklamalarga chidamlilik va estetik interfeysga ega ishlarim.",
      all: "Barcha loyihalar",
      featured: "Tanlanganlar",
      liveDemo: "Jonli ko'rish",
      githubRepo: "GitHub kod",
      viewDetails: "Batafsil",
      searchPlaceholder: "Loyiha yoki texnologiya bo'yicha qidiruv...",
      noProjectsFound: "Qidiruvingiz bo'yicha loyiha topilmadi.",
      filterByCategory: "Kategoriya bo'yicha saralash",
    },
    statistics: {
      badge: "Raqamlarda",
      title: "Real vaqt statistikasi va metrikalar",
      subtitle: "Mening professional faoliyatim va platformaning jonli ko'rsatkichlari.",
      expYears: "Yillik amaliy tajriba",
      completedProjects: "Tugallangan yirik loyihalar",
      happyClients: "Mamnun mijozlar & hamkorlar",
      commitsStars: "Git commits & open-source",
      telegramSpeed: "Telegramda javob tezligi",
      liveDataBadge: "Jonli sinxronizatsiya",
    },
    contact: {
      badge: "Aloqa",
      title: "Birgalikda ajoyib loyiha yaratamiz",
      subtitle: "G'oyangiz bormi yoki yangi loyihani muhokama qilmoqchimisiz? Xabar qoldiring, u darhol Telegramimga yetib boradi.",
      firstName: "Ismingiz",
      lastName: "Familiyangiz",
      phoneNumber: "Telefon raqamingiz",
      message: "Xabaringiz",
      placeholderFirstName: "Masalan: Dilshod",
      placeholderLastName: "Masalan: Vapayev",
      placeholderPhone: "+998 91 915 50 48",
      placeholderMessage: "Loyihangiz tavsifi, talablari yoki taklifingiz haqida yozing...",
      submitButton: "Xabarni yuborish",
      submitting: "Yuborilmoqda...",
      successTitle: "Xabaringiz qabul qilindi!",
      successMessage: "Rahmat! Xabaringiz muvaffaqiyatli saqlandi va to'g'ridan-to'g'ri Telegramimga yuborildi. Tez orada siz bilan bog'lanaman.",
      telegramNotice: "Xabaringiz to'g'ridan-to'g'ri Telegram bot orqali muallifga boradi",
      directContactTitle: "To'g'ridan-to'g'ri aloqa",
      sendAnother: "Yana yangi xabar yuborish",
      quickResponse: "O'rtacha javob berish vaqti: 15-30 daqiqa",
      errors: {
        required: "Ushbu maydon to'ldirilishi shart",
        invalidPhone: "Iltimos, to'g'ri telefon raqam kiriting",
        tooShort: "Xabar matni kamida 10 ta belgidan iborat bo'lishi kerak",
      },
    },
    footer: {
      bio: "Senior Full Stack dasturchi va tizimlar arxitektori. Yuqori unumdor, chiroyli va qulay dasturiy yechimlar yaratishga ixtisoslashgan.",
      quickLinks: "Tezkor havolalar",
      connectTitle: "Ijtimoiy tarmoqlar",
      rightsReserved: "Barcha huquqlar himoyalangan.",
      designedWith: "Next.js, React, Tailwind CSS va Framer Motion asosida tayyorlandi",
      backToTop: "Yuqoriga qaytish",
    },
    admin: {
      title: "Boshqaruv Paneli",
      subtitle: "Portfolio ma'lumotlari, loyihalar, xabarlar va tashriflar tahlili",
      loginTitle: "Admin tizimiga kirish",
      loginSubtitle: "Portfolio sozlamalari va tahliliga kirish uchun parolni kiriting",
      passwordPlaceholder: "Admin parolini kiriting (default: admin123)",
      loginBtn: "Kirish",
      logoutBtn: "Chiqish",
      invalidPass: "Noto'g'ri parol! Qaytadan urinib ko'ring.",
      tabs: {
        analytics: "Tashriflar Analitikasi",
        projects: "Loyihalar Boshqaruvi",
        messages: "Kelgan Xabarlar",
        profile: "Profil & Men haqimda",
        skillsExp: "Ko'nikmalar & Tajriba",
        socials: "Ijtimoiy & Aloqa",
        settings: "SEO & Telegram Sozlamalar",
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      statistics: 'Statistics',
      contact: 'Contact',
      resume: 'Resume',
      admin: 'Admin Panel',
    },
    hero: {
      statusAvailable: 'Available for new projects',
      greeting: "Hello, I am",
      role: 'Senior Full Stack & Cloud Architect',
      subtitle: 'Building exceptional digital experiences with Apple, Linear, and Stripe-level precision, performance, and craftsmanship.',
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
      downloadCv: "Download CV (Resume)",
      yearsExp: "Years Experience",
      completedProjects: "Projects Delivered",
      clientSatisfaction: "Client Satisfaction",
      techStack: "Core Technologies",
    },
    about: {
      badge: "About Me",
      title: "Engineering philosophy for the modern web",
      subtitle: "Combining thoughtful design engineering, clean architecture, and relentless performance.",
      card1Title: "Clean Architecture & Scalability",
      card1Desc: "Engineered with strict TypeScript, modular micro-frontends, and robust design patterns.",
      card1Badge: "Architecture",
      card2Title: "Lightning-Fast Performance",
      card2Desc: "99+ Core Web Vitals, Edge-rendered caching, and zero-jank frame rates.",
      card2Badge: "Performance",
      card3Title: "Apple & Linear UI/UX Craft",
      card3Desc: "Fluid Framer Motion micro-interactions, subtle glassmorphism, and accessible ergonomics.",
      card3Badge: "UI/UX Craft",
      card4Title: "Cloud, DevOps & AI Integration",
      card4Desc: "Containerized CI/CD pipelines, automated deployments, and native Gemini AI workflows.",
      card4Badge: "DevOps & AI",
      readMore: "Learn More",
    },
    skills: {
      badge: "Skills & Stack",
      title: "Technical Expertise",
      subtitle: "A comprehensive breakdown of tools, frameworks, and languages in my active stack.",
      all: "All Tech",
      frontend: "Frontend",
      backend: "Backend & API",
      cloudDb: "Cloud & Database",
      mobileAi: "Mobile & AI",
      toolsDevops: "DevOps & Tools",
      proficiency: "Proficiency",
      years: "yrs experience",
    },
    experience: {
      badge: "Career Track",
      title: "Work Experience & History",
      subtitle: "Proven track record of engineering leadership and delivering high-stakes software.",
      present: "Present",
      keyAchievements: "Key Achievements & Impact:",
      technologiesUsed: "Tech Stack & Tools:",
    },
    projects: {
      badge: "Portfolio",
      title: "Featured Engineering Work",
      subtitle: "Curated collection of production applications, distributed platforms, and developer tools.",
      all: "All Projects",
      featured: "Featured",
      liveDemo: "Live Demo",
      githubRepo: "GitHub Source",
      viewDetails: "Details",
      searchPlaceholder: "Search projects or technologies...",
      noProjectsFound: "No projects match your search criteria.",
      filterByCategory: "Filter by category",
    },
    statistics: {
      badge: "By The Numbers",
      title: "Real-Time Metrics & Impact",
      subtitle: "Verified track record of software delivery and global platform metrics.",
      expYears: "Years of Experience",
      completedProjects: "Production Projects",
      happyClients: "Happy Global Clients",
      commitsStars: "GitHub Commits & Stars",
      telegramSpeed: "Telegram Response Time",
      liveDataBadge: "Live Synchronized",
    },
    contact: {
      badge: "Get in Touch",
      title: "Let's build something remarkable",
      subtitle: "Have a project in mind or want to collaborate? Drop me a message and it will instantly notify my Telegram bot.",
      firstName: "First Name",
      lastName: "Last Name",
      phoneNumber: "Phone Number",
      message: "Message",
      placeholderFirstName: "e.g. Alex",
      placeholderLastName: "e.g. Morgan",
      placeholderPhone: "+1 (555) 019-2834",
      placeholderMessage: "Tell me about your project scope, timeline, or inquiry...",
      submitButton: "Send Message",
      submitting: "Sending...",
      successTitle: "Message Delivered!",
      successMessage: "Thank you! Your message was securely saved and dispatched straight to my Telegram bot. I will get back to you shortly.",
      telegramNotice: "Direct real-time notification to the author's Telegram Bot",
      directContactTitle: "Direct Channels",
      sendAnother: "Send another message",
      quickResponse: "Typical response time: 15-30 minutes",
      errors: {
        required: "This field is required",
        invalidPhone: "Please enter a valid phone number",
        tooShort: "Message must be at least 10 characters",
      },
    },
    footer: {
      bio: "Senior Full Stack Engineer & Cloud Systems Architect dedicated to crafting world-class digital products with exceptional UX.",
      quickLinks: "Quick Navigation",
      connectTitle: "Social Channels",
      rightsReserved: "All rights reserved.",
      designedWith: "Crafted with Next.js, React, Tailwind CSS, and Framer Motion",
      backToTop: "Back to top",
    },
    admin: {
      title: "Portfolio Control Center",
      subtitle: "Manage content, projects, contact messages, and real-time visitor analytics",
      loginTitle: "Admin Authentication",
      loginSubtitle: "Enter master password to access portfolio management tools",
      passwordPlaceholder: "Enter admin password (default: admin123)",
      loginBtn: "Authenticate",
      logoutBtn: "Log Out",
      invalidPass: "Invalid password! Please check credentials and retry.",
      tabs: {
        analytics: "Visitor Analytics",
        projects: "Projects Manager",
        messages: "Contact Inbox",
        profile: "Profile & About",
        skillsExp: "Skills & Experience",
        socials: "Social & Contact",
        settings: "SEO & Telegram Bot",
      },
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'Обо мне',
      skills: 'Навыки',
      experience: 'Опыт',
      projects: 'Проекты',
      statistics: 'Статистика',
      contact: 'Контакты',
      resume: 'Резюме',
      admin: 'Админ-панель',
    },
    hero: {
      statusAvailable: 'Открыт для новых проектов',
      greeting: "Привет, я",
      role: 'Senior Full Stack & Cloud Инженер',
      subtitle: 'Создаю безупречные веб и мобильные приложения с эстетикой Apple, Linear и Stripe.',
      ctaProjects: "Смотреть проекты",
      ctaContact: "Связаться со мной",
      downloadCv: "Скачать резюме (CV)",
      yearsExp: "Лет опыта",
      completedProjects: "Успешных проектов",
      clientSatisfaction: "Довольных клиентов",
      techStack: "Ключевой стек",
    },
    about: {
      badge: "Обо мне",
      title: "Философия современной разработки",
      subtitle: "Сочетание чистой архитектуры, высочайшей производительности и продуманного UI/UX.",
      card1Title: "Чистая архитектура и надежность",
      card1Desc: "Масштабируемые микросервисы, строгий TypeScript и проверенные паттерны проектирования.",
      card1Badge: "Архитектура",
      card2Title: "Максимальная скорость",
      card2Desc: "Показатели 99+ Core Web Vitals, SSR и мгновенный отклик интерфейса.",
      card2Badge: "Скорость",
      card3Title: "Дизайн уровня Apple и Linear",
      card3Desc: "Плавные анимации Framer Motion, элегантный глассморфизм и идеальная эргономика.",
      card3Badge: "UI/UX",
      card4Title: "Cloud, DevOps и ИИ интеграции",
      card4Desc: "Docker, Kubernetes, автоматизированный CI/CD и внедрение современных AI моделей.",
      card4Badge: "DevOps & AI",
      readMore: "Подробнее",
    },
    skills: {
      badge: "Стек технологий",
      title: "Профессиональные навыки",
      subtitle: "Полный обзор инструментов, фреймворков и баз данных в моем арсенале.",
      all: "Все",
      frontend: "Фронтенд",
      backend: "Бэкенд & API",
      cloudDb: "Облако & БД",
      mobileAi: "Мобильные & ИИ",
      toolsDevops: "DevOps & Утилиты",
      proficiency: "Уровень",
      years: "лет опыта",
    },
    experience: {
      badge: "Карьера",
      title: "Опыт работы и достижения",
      subtitle: "История профессионального роста и ключевые инженерные проекты.",
      present: "По наст. время",
      keyAchievements: "Ключевые достижения и результаты:",
      technologiesUsed: "Использованные технологии:",
    },
    projects: {
      badge: "Портфолио",
      title: "Избранные проекты",
      subtitle: "Коллекция высоконагруженных платформ, SaaS решений и open-source разработок.",
      all: "Все проекты",
      featured: "Избранные",
      liveDemo: "Демо онлайн",
      githubRepo: "Исходный код",
      viewDetails: "Детали",
      searchPlaceholder: "Поиск проекта или технологии...",
      noProjectsFound: "По вашему запросу ничего не найдено.",
      filterByCategory: "Фильтр по категориям",
    },
    statistics: {
      badge: "В цифрах",
      title: "Живая статистика и метрики",
      subtitle: "Проверенные показатели производительности и активности платформы.",
      expYears: "Лет практического опыта",
      completedProjects: "Завершенных проектов",
      happyClients: "Довольных клиентов",
      commitsStars: "Git коммиты и звёзды",
      telegramSpeed: "Скорость ответа в Telegram",
      liveDataBadge: "Живая синхронизация",
    },
    contact: {
      badge: "Связь",
      title: "Давайте создадим что-то выдающееся",
      subtitle: "Есть идея или проект? Оставьте сообщение, и оно моментально поступит в мой Telegram-бот.",
      firstName: "Имя",
      lastName: "Фамилия",
      phoneNumber: "Номер телефона",
      message: "Сообщение",
      placeholderFirstName: "Например: Дмитрий",
      placeholderLastName: "Например: Иванов",
      placeholderPhone: "+7 (999) 123-45-67",
      placeholderMessage: "Опишите ваш проект, требования или вопросы...",
      submitButton: "Отправить сообщение",
      submitting: "Отправка...",
      successTitle: "Сообщение доставлено!",
      successMessage: "Спасибо! Ваше сообщение сохранено и мгновенно отправлено в мой Telegram. Я свяжусь с вами в ближайшее время.",
      telegramNotice: "Прямое уведомление автору в Telegram Bot в реальном времени",
      directContactTitle: "Прямые контакты",
      sendAnother: "Отправить еще сообщение",
      quickResponse: "Среднее время ответа: 15-30 минут",
      errors: {
        required: "Это поле обязательно для заполнения",
        invalidPhone: "Пожалуйста, введите корректный номер телефона",
        tooShort: "Сообщение должно содержать минимум 10 символов",
      },
    },
    footer: {
      bio: "Senior Full Stack разработчик и архитектор облачных решений. Создаю эстетичные и производительные цифровые продукты.",
      quickLinks: "Быстрые ссылки",
      connectTitle: "Социальные сети",
      rightsReserved: "Все права защищены.",
      designedWith: "Сделано на Next.js, React, Tailwind CSS и Framer Motion",
      backToTop: "Наверх",
    },
    admin: {
      title: "Панель управления",
      subtitle: "Управление контентом, проектами, сообщениями и аналитикой посетителей",
      loginTitle: "Вход в панель администратора",
      loginSubtitle: "Введите пароль для доступа к управлению портфолио",
      passwordPlaceholder: "Введите пароль администратора (по умолчанию: admin123)",
      loginBtn: "Войти",
      logoutBtn: "Выйти",
      invalidPass: "Неверный пароль! Попробуйте снова.",
      tabs: {
        analytics: "Аналитика трафика",
        projects: "Управление проектами",
        messages: "Входящие сообщения",
        profile: "Профиль и Обо мне",
        skillsExp: "Навыки и Опыт",
        socials: "Соцсети и Контакты",
        settings: "SEO и Telegram Бот",
      },
    },
  },
  tr: {
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımda',
      skills: 'Yetenekler',
      experience: 'Deneyim',
      projects: 'Projelerim',
      statistics: 'İstatistikler',
      contact: 'İletişim',
      resume: 'Özgeçmiş',
      admin: 'Yönetim Paneli',
    },
    hero: {
      statusAvailable: 'Yeni projeler için uygun',
      greeting: "Merhaba, ben",
      role: 'Kıdemli Full Stack & Bulut Mimarı',
      subtitle: 'Apple, Linear ve Stripe standartlarında yüksek performanslı, estetik ve güvenli yazılımlar geliştiriyorum.',
      ctaProjects: "Projeleri Keşfet",
      ctaContact: "İletişime Geç",
      downloadCv: "Özgeçmişi İndir (CV)",
      yearsExp: "Yıllık Deneyim",
      completedProjects: "Tamamlanan Proje",
      clientSatisfaction: "Müşteri Memnuniyeti",
      techStack: "Kullandığım Teknolojiler",
    },
    about: {
      badge: "Hakkımda",
      title: "Modern yazılım geliştirme vizyonum",
      subtitle: "Temiz mimari, üstün performans ve kusursuz kullanıcı deneyiminin buluşma noktası.",
      card1Title: "Temiz Mimari ve Ölçeklenebilirlik",
      card1Desc: "Güçlü TypeScript tipleri, modüler mikro-servisler ve sürdürülebilir kod standartları.",
      card1Badge: "Mimari",
      card2Title: "Yıldırım Hızında Performans",
      card2Desc: "99+ Core Web Vitals skoru, Edge önbellekleme ve anında sayfa yüklemeleri.",
      card2Badge: "Performans",
      card3Title: "Apple ve Linear Seviyesinde Tasarım",
      card3Desc: "Akıcı Framer Motion animasyonları, zarif cam efektleri ve sezgisel arayüzler.",
      card3Badge: "UI/UX",
      card4Title: "Bulut, DevOps ve Yapay Zeka",
      card4Desc: "Docker, Kubernetes, CI/CD süreçleri ve gelişmiş LLM/Gemini yapay zeka entegrasyonları.",
      card4Badge: "DevOps & AI",
      readMore: "Daha Fazla Bilgi",
    },
    skills: {
      badge: "Yetenekler",
      title: "Teknik Uzmanlıklarım",
      subtitle: "Modern frontend, backend, bulut ve veritabanı teknolojileri yelpazem.",
      all: "Tümü",
      frontend: "Frontend",
      backend: "Backend & API",
      cloudDb: "Bulut & Veritabanı",
      mobileAi: "Mobil & Yapay Zeka",
      toolsDevops: "DevOps & Araçlar",
      proficiency: "Yetkinlik",
      years: "yıl deneyim",
    },
    experience: {
      badge: "Kariyer",
      title: "İş Deneyimi ve Kilometre Taşları",
      subtitle: "Global teknoloji şirketlerinde ve kritik projelerde üstlendiğim roller.",
      present: "Günümüz",
      keyAchievements: "Temel Başarılar ve Çıktılar:",
      technologiesUsed: "Kullanılan Teknolojiler:",
    },
    projects: {
      badge: "Portfolyo",
      title: "Öne Çıkan Projelerim",
      subtitle: "Yüksek verimli SaaS platformları, web uygulamaları ve açık kaynak çalışmalarım.",
      all: "Tüm Projeler",
      featured: "Öne Çıkanlar",
      liveDemo: "Canlı Demo",
      githubRepo: "GitHub Kodu",
      viewDetails: "Detaylar",
      searchPlaceholder: "Proje veya teknoloji ara...",
      noProjectsFound: "Aramanıza uygun proje bulunamadı.",
      filterByCategory: "Kategoriye göre filtrele",
    },
    statistics: {
      badge: "Rakamlarla",
      title: "Canlı İstatistikler ve Metrikler",
      subtitle: "Profesyonel kariyerim ve platformun gerçek zamanlı göstergeleri.",
      expYears: "Yıllık Pratik Deneyim",
      completedProjects: "Başarıyla Biten Proje",
      happyClients: "Memnun Müşteri",
      commitsStars: "Git Commit & Yıldızlar",
      telegramSpeed: "Telegram Yanıt Hızı",
      liveDataBadge: "Canlı Senkronizasyon",
    },
    contact: {
      badge: "İletişim",
      title: "Birlikte harika bir proje inşa edelim",
      subtitle: "Yeni bir fikir veya iş birliği mi planlıyorsunuz? Mesaj bırakın, anında Telegram botuma iletilsin.",
      firstName: "Adınız",
      lastName: "Soyadınız",
      phoneNumber: "Telefon Numaranız",
      message: "Mesajınız",
      placeholderFirstName: "Örn: Emre",
      placeholderLastName: "Örn: Yılmaz",
      placeholderPhone: "+90 (555) 123 45 67",
      placeholderMessage: "Projeniz, hedefleriniz veya teklifiniz hakkında bilgi verin...",
      submitButton: "Mesajı Gönder",
      submitting: "Gönderiliyor...",
      successTitle: "Mesajınız Ulaştı!",
      successMessage: "Teşekkürler! Mesajınız veritabanına kaydedildi ve doğrudan Telegram botuma iletildi. En kısa sürede dönüş yapacağım.",
      telegramNotice: "Telegram Botu üzerinden yazara gerçek zamanlı doğrudan bildirim",
      directContactTitle: "Doğrudan İletişim Kanalları",
      sendAnother: "Yeni bir mesaj gönder",
      quickResponse: "Ortalama yanıt süresi: 15-30 dakika",
      errors: {
        required: "Bu alan zorunludur",
        invalidPhone: "Lütfen geçerli bir telefon numarası girin",
        tooShort: "Mesaj en az 10 karakterden oluşmalıdır",
      },
    },
    footer: {
      bio: "Kıdemli Full Stack Yazılım Mühendisi ve Bulut Mimarı. Yüksek kaliteli ve estetik dijital ürünler geliştirir.",
      quickLinks: "Hızlı Bağlantılar",
      connectTitle: "Sosyal Ağlar",
      rightsReserved: "Tüm hakları saklıdır.",
      designedWith: "Next.js, React, Tailwind CSS ve Framer Motion ile hazırlandı",
      backToTop: "Yukarı çık",
    },
    admin: {
      title: "Yönetim Paneli",
      subtitle: "İçerik, projeler, gelen mesajlar ve ziyaretçi analitiği kontrol merkezi",
      loginTitle: "Yönetici Girişi",
      loginSubtitle: "Portfolyo ayarlarına erişmek için şifrenizi girin",
      passwordPlaceholder: "Yönetici şifresi (varsayılan: admin123)",
      loginBtn: "Giriş Yap",
      logoutBtn: "Çıkış",
      invalidPass: "Hatalı şifre! Lütfen tekrar deneyin.",
      tabs: {
        analytics: "Ziyaretçi Analitiği",
        projects: "Proje Yönetimi",
        messages: "Gelen Mesajlar",
        profile: "Profil & Hakkımda",
        skillsExp: "Yetenek & Deneyim",
        socials: "Sosyal & İletişim",
        settings: "SEO & Telegram Bot",
      },
    },
  },
  tg: {
    nav: {
      home: 'Асосӣ',
      about: 'Дар бораи ман',
      skills: 'Маҳоратҳо',
      experience: 'Таҷриба',
      projects: 'Лоиҳаҳо',
      statistics: 'Омор',
      contact: 'Тамос',
      resume: 'Резюме',
      admin: 'Панели мудир',
    },
    hero: {
      statusAvailable: 'Барои лоиҳаҳои нав омода',
      greeting: "Салом, ман",
      role: 'Муҳандиси Full Stack ва Cloud',
      subtitle: 'Барномаҳои замонавӣ, баландсуръат ва амни вебу мобилӣ дар сатҳи Apple, Linear ва Stripe месозам.',
      ctaProjects: "Дидани лоиҳаҳо",
      ctaContact: "Тамос гирифтан",
      downloadCv: "Боргирии резюме (CV)",
      yearsExp: "Сол таҷриба",
      completedProjects: "Лоиҳаи анҷомшуда",
      clientSatisfaction: "Қаноатмандии мизоҷон",
      techStack: "Технологияҳои асосӣ",
    },
    about: {
      badge: "Дар бораи ман",
      title: "Фалсафаи таҳияи маҳсулоти муосири рақамӣ",
      subtitle: "Таъмини маҳсулнокии баланд, амният ва таҷрибаи беҳамтои корбарӣ дар ҳар сатри код.",
      card1Title: "Меъмории тоза ва код",
      card1Desc: "Микросервисҳои миқёспазир, Clean Architecture ва TypeScript-и дақиқ.",
      card1Badge: "Меъморӣ",
      card2Title: "Суръати бениҳоят баланд",
      card2Desc: "Нишондиҳандаҳои 99+ дар PageSpeed ва кори бардавом бо технологияҳои Server-Side.",
      card2Badge: "Суръат",
      card3Title: "Тарҳрезии сатҳи Apple ва Linear",
      card3Desc: "Аниматсияҳои равони Framer Motion, шишабандии муосир ва интерфейси зебо.",
      card3Badge: "UI/UX",
      card4Title: "Интегратсияи Cloud, DevOps ва AI",
      card4Desc: "Docker, Kubernetes, автоматикунонии CI/CD ва пайвасти зеҳни сунъии Gemini.",
      card4Badge: "DevOps & AI",
      readMore: "Муфассал",
    },
    skills: {
      badge: "Маҳоратҳо",
      title: "Маҷмӯи технологияҳои ман",
      subtitle: "Асбобҳо ва фреймворкҳои муосир аз Frontend то инфрасохтори абрӣ.",
      all: "Ҳама",
      frontend: "Frontend",
      backend: "Backend & API",
      cloudDb: "Абр ва Пойгоҳи додаҳо",
      mobileAi: "Мобилӣ ва AI",
      toolsDevops: "DevOps ва Асбобҳо",
      proficiency: "Сатҳ",
      years: "сол таҷриба",
    },
    experience: {
      badge: "Фаъолият",
      title: "Таҷрибаи корӣ ва марҳилаҳои касбӣ",
      subtitle: "Таҷрибаи муҳандисӣ дар ширкатҳои байналмилалӣ ва лоиҳаҳои бузург.",
      present: "То имрӯз",
      keyAchievements: "Дастовардҳои асосӣ ва натиҷаҳо:",
      technologiesUsed: "Технологияҳои истифодашуда:",
    },
    projects: {
      badge: "Портфолио",
      title: "Лоиҳаҳои баргузидаи ман",
      subtitle: "Лоиҳаҳои воқеӣ бо меъмории муосир, суръати баланд ва интерфейси дилрабо.",
      all: "Ҳамаи лоиҳаҳо",
      featured: "Баргузидаҳо",
      liveDemo: "Намоиши зинда",
      githubRepo: "Коди GitHub",
      viewDetails: "Тафсилот",
      searchPlaceholder: "Ҷустуҷӯи лоиҳа ё технология...",
      noProjectsFound: "Мувофиқи ҷустуҷӯ лоиҳае ёфт нашуд.",
      filterByCategory: "Филтр аз рӯи гурӯҳ",
    },
    statistics: {
      badge: "Дар рақамҳо",
      title: "Омори зинда ва нишондиҳандаҳо",
      subtitle: "Фаъолияти касбӣ ва нишондиҳандаҳои воқеии платформа.",
      expYears: "Сол таҷрибаи амалӣ",
      completedProjects: "Лоиҳаҳои анҷомёфта",
      happyClients: "Мизоҷони қаноатманд",
      commitsStars: "Git коммитҳо ва ситораҳо",
      telegramSpeed: "Суръати посух дар Telegram",
      liveDataBadge: "Ҳамоҳангсозии зинда",
    },
    contact: {
      badge: "Тамос",
      title: "Биёед як лоиҳаи олӣ созем",
      subtitle: "Фикр ё пешниҳоде доред? Паём фиристед, он фавран ба боти Telegram-и ман мерасад.",
      firstName: "Ном",
      lastName: "Насаб",
      phoneNumber: "Рақами телефон",
      message: "Паёми шумо",
      placeholderFirstName: "Масалан: Фарҳод",
      placeholderLastName: "Масалан: Раҳимов",
      placeholderPhone: "+992 90 123 45 67",
      placeholderMessage: "Дар бораи талаботи лоиҳа ё саволи худ нависед...",
      submitButton: "Фиристодани паём",
      submitting: "Дар ҳоли ирсол...",
      successTitle: "Паёми шумо қабул шуд!",
      successMessage: "Ташаккур! Паёми шумо сабт шуд ва мустақиман ба боти Telegram-и ман фиристода шуд. Ба зудӣ посух медиҳам.",
      telegramNotice: "Огоҳии мустақим дар вақти воқеӣ ба боти Telegram-и муаллиф",
      directContactTitle: "Роҳҳои мустақими тамос",
      sendAnother: "Фиристодани паёми нав",
      quickResponse: "Вақти миёнаи посух: 15-30 дақиқа",
      errors: {
        required: "Ин майдон бояд пур карда шавад",
        invalidPhone: "Лутфан рақами дурусти телефонро ворид намое",
        tooShort: "Матни паём бояд на камтар аз 10 аломат бошад",
      },
    },
    footer: {
      bio: "Муҳандиси ботаҷрибаи Full Stack ва меъмори системаҳои абрӣ. Барои сохтани барномаҳои босифат ва зебо ихтисос ёфтааст.",
      quickLinks: "Истинодҳои зуд",
      connectTitle: "Шабакаҳои иҷтимоӣ",
      rightsReserved: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
      designedWith: "Бо Next.js, React, Tailwind CSS ва Framer Motion сохта шудааст",
      backToTop: "Ба боло",
    },
    admin: {
      title: "Панели идоракунӣ",
      subtitle: "Идоракунии мундариҷа, лоиҳаҳо, паёмҳо ва омори боздидҳо",
      loginTitle: "Воридшавӣ ба панели мудир",
      loginSubtitle: "Барои дастрасӣ ба танзимот паролро ворид кунед",
      passwordPlaceholder: "Пароли мудирро ворид кунед (пешфарз: admin123)",
      loginBtn: "Ворид шудан",
      logoutBtn: "Баромад",
      invalidPass: "Пароли нодуруст! Лутфан бори дигар кӯшиш кунед.",
      tabs: {
        analytics: "Омори боздидҳо",
        projects: "Идоракунии лоиҳаҳо",
        messages: "Паёмҳои воридотӣ",
        profile: "Профил ва Дар бораи ман",
        skillsExp: "Маҳорат ва Таҷриба",
        socials: "Шабакаҳо ва Тамос",
        settings: "SEO ва Telegram Бот",
      },
    },
  },
  kk: {
    nav: {
      home: 'Басты бет',
      about: 'Мен туралы',
      skills: 'Дағдылар',
      experience: 'Тәжірибе',
      projects: 'Жобаларым',
      statistics: 'Статистика',
      contact: 'Байланыс',
      resume: 'Түйіндеме',
      admin: 'Әкімшілік панелі',
    },
    hero: {
      statusAvailable: 'Жаңа жобаларға ашық',
      greeting: "Сәлем, мен",
      role: 'Senior Full Stack & Cloud Инженер',
      subtitle: 'Apple, Linear және Stripe деңгейіндегі өнімді, жылдам әрі қауіпсіз веб және мобильді қосымшалар жасаймын.',
      ctaProjects: "Жобаларды көру",
      ctaContact: "Байланысу",
      downloadCv: "Түйіндемені жүктеу (CV)",
      yearsExp: "Жылдық тәжірибе",
      completedProjects: "Аяқталған жобалар",
      clientSatisfaction: "Клиенттердің ризашылығы",
      techStack: "Негізгі технологиялар",
    },
    about: {
      badge: "Мен туралы",
      title: "Заманауи сандық өнімдерді жасау философиясы",
      subtitle: "Әрбір код жолы мен пиксел арқылы жоғары өнімділік пен ыңғайлылықты қамтамасыз етемін.",
      card1Title: "Таза архитектура және сапа",
      card1Desc: "Ауқымды микросервистер, Clean Architecture және қатаң TypeScript типтері.",
      card1Badge: "Архитектура",
      card2Title: "Аса жоғары жылдамдық",
      card2Desc: "99+ Core Web Vitals, Server-Side Rendering және лезде жүктелу жылдамдығы.",
      card2Badge: "Өнімділік",
      card3Title: "Apple және Linear деңгейіндегі дизайн",
      card3Desc: "Framer Motion анимациялары, әсем шыны эффектілері және тартымды UI/UX.",
      card3Badge: "UI/UX",
      card4Title: "Cloud, DevOps және AI интеграциясы",
      card4Desc: "Docker, Kubernetes, автоматтандырылған CI/CD және Gemini жасанды интеллект қызметтері.",
      card4Badge: "DevOps & AI",
      readMore: "Толығырақ",
    },
    skills: {
      badge: "Дағдылар",
      title: "Менің технологиялық арсеналым",
      subtitle: "Frontend-тен бастап бұлттық инфрақұрылымға дейінгі барлық заманауи құралдар.",
      all: "Барлығы",
      frontend: "Frontend",
      backend: "Backend & API",
      cloudDb: "Бұлт және ДҚ",
      mobileAi: "Мобильді & AI",
      toolsDevops: "DevOps & Құралдар",
      proficiency: "Деңгей",
      years: "жыл тәжірибе",
    },
    experience: {
      badge: "Мансап",
      title: "Жұмыс тәжірибесі мен жетістіктер",
      subtitle: "Халықаралық IT компаниялардағы жетекші инженерлік тәжірибем.",
      present: "Қазіргі уақытқа дейін",
      keyAchievements: "Негізгі жетістіктер мен нәтижелер:",
      technologiesUsed: "Қолданылған технологиялар:",
    },
    projects: {
      badge: "Портфолио",
      title: "Таңдаулы жобаларым",
      subtitle: "Жоғары жүктемеге төзімді, заманауи архитектурасы бар сапалы веб жүйелер.",
      all: "Барлық жобалар",
      featured: "Таңдаулы",
      liveDemo: "Тікелей көру",
      githubRepo: "GitHub кодын көру",
      viewDetails: "Толық ақпарат",
      searchPlaceholder: "Жоба немесе технология бойынша іздеу...",
      noProjectsFound: "Сұранысыңыз бойынша ешқандай жоба табылмады.",
      filterByCategory: "Санат бойынша сүзу",
    },
    statistics: {
      badge: "Сандар сөйлейді",
      title: "Нақты уақыттағы статистика мен көрсеткіштер",
      subtitle: "Кәсіби жұмыс өтілі мен платформаның нақты көрсеткіштері.",
      expYears: "Жылдық тәжірибе",
      completedProjects: "Сәтті аяқталған жоба",
      happyClients: "Риза клиенттер",
      commitsStars: "Git коммиттер мен жұлдыздар",
      telegramSpeed: "Telegram-да жауап беру жылдамдығы",
      liveDataBadge: "Тікелей синхронизация",
    },
    contact: {
      badge: "Байланыс",
      title: "Бірге керемет жоба жасаймыз",
      subtitle: "Идеяңыз немесе ұсынысыңыз бар ма? Хабарлама қалдырыңыз, ол лезде Telegram ботыма жетеді.",
      firstName: "Атыңыз",
      lastName: "Тегіңіз",
      phoneNumber: "Телефон нөміріңіз",
      message: "Хабарламаңыз",
      placeholderFirstName: "Мысалы: Нұрсұлтан",
      placeholderLastName: "Мысалы: Серіков",
      placeholderPhone: "+7 (701) 123 45 67",
      placeholderMessage: "Жобаңыздың сипаттамасы, мерзімі немесе ұсынысыңыз туралы жазыңыз...",
      submitButton: "Хабарламаны жіберу",
      submitting: "Жіберілуде...",
      successTitle: "Хабарламаңыз қабылданды!",
      successMessage: "Рақмет! Хабарламаңыз сақталды және тікелей менің Telegram-ыма жолданды. Жақын арада сізбен байланысамын.",
      telegramNotice: "Telegram Bot арқылы авторға нақты уақытта жедел хабарландыру",
      directContactTitle: "Тікелей байланыс жолдары",
      sendAnother: "Тағы жаңа хабарлама жіберу",
      quickResponse: "Орташа жауап беру уақыты: 15-30 минут",
      errors: {
        required: "Бұл өрісті толтыру міндетті",
        invalidPhone: "Дұрыс телефон нөмірін енгізіңіз",
        tooShort: "Хабарлама кемінде 10 таңбадан тұруы керек",
      },
    },
    footer: {
      bio: "Senior Full Stack әзірлеушісі және бұлттық жүйелер архитекторы. Ыңғайлы, әдемі және жылдам цифрлық шешімдер жасайды.",
      quickLinks: "Жылдам сілтемелер",
      connectTitle: "Әлеуметтік желілер",
      rightsReserved: "Барлық құқықтар қорғалған.",
      designedWith: "Next.js, React, Tailwind CSS және Framer Motion негізінде жасалды",
      backToTop: "Жоғарыға оралу",
    },
    admin: {
      title: "Басқару Панелі",
      subtitle: "Контент, жобалар, хабарламалар және келушілер аналитикасы",
      loginTitle: "Әкімші ретінде кіру",
      loginSubtitle: "Баптауларға қол жеткізу үшін құпия сөзді енгізіңіз",
      passwordPlaceholder: "Әкімші құпия сөзі (әдепкі: admin123)",
      loginBtn: "Кіру",
      logoutBtn: "Шығу",
      invalidPass: "Құпия сөз қате! Қайталап көріңіз.",
      tabs: {
        analytics: "Келушілер Аналитикасы",
        projects: "Жобаларды Басқару",
        messages: "Келген Хабарламалар",
        profile: "Профиль & Мен туралы",
        skillsExp: "Дағдылар & Тәжірибе",
        socials: "Әлеуметтік & Байланыс",
        settings: "SEO & Telegram Бот",
      },
    },
  },
};
