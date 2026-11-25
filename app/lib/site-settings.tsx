"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemeMode = "dark" | "light";
export type Language = "en" | "uz" | "ru";

type TranslationContent = {
  nav: {
    about: string;
    process: string;
    stack: string;
    work: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  about: {
    label: string;
    title: string;
    facts: Array<{ label: string; value: string }>;
    paragraphs: string[];
    emailLabel: string;
    phoneLabel: string;
  };
  process: {
    label: string;
    title: string;
    lead: string;
    steps: Array<{ title: string; text: string }>;
  };
  stack: {
    label: string;
    title: string;
    intro: string;
    stackTitle: string;
    toolsTitle: string;
    groups: Array<{ title: string; tools: string[] }>;
  };
  work: {
    label: string;
    title: string;
    intro: string;
    linkLabel: string;
    more: string;
    items: Array<{ title: string; text: string; kind: string }>;
  };
  contact: {
    label: string;
    title: string;
    intro: string;
    socialsTitle: string;
    socials: Array<{ label: string; handle: string; href: string }>;
    form: {
      title: string;
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      optional: string;
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      invalid: string;
      successTitle: string;
      successMessage: string;
      again: string;
      errorTitle: string;
      errorMessage: string;
      networkError: string;
      fallbackButton: string;
      retry: string;
    };
  };
  header: {
    hire: string;
    menu: string;
    close: string;
  };
  footer: {
    note: string;
    top: string;
    sections: string;
    kicker: string;
  };
  common: {
    skip: string;
    theme: string;
    lang: string;
  };
};

const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      about: "About",
      process: "Process",
      stack: "Stack",
      work: "Work",
      contact: "Contact",
    },

    hero: {
      eyebrow: "Frontend & Full-stack Developer · Uzbekistan",
      lead: "I build websites and web applications using JavaScript, React, and Next.js. I enjoy working on different projects, from interactive websites to dashboards and web tools.",
      primary: "View my projects",
      secondary: "GitHub",
    },

    about: {
      label: "About me",
      title: "A developer who enjoys building things",
      facts: [
        { label: "Age", value: "13" },
        { label: "Started coding", value: "2023" },
        { label: "Projects", value: "30+" },
        { label: "Location", value: "Uzbekistan" },
      ],
      paragraphs: [
        "I'm a developer from Uzbekistan. I started learning programming in 2023 and have been building projects ever since.",
        "I mainly work with JavaScript, React, Next.js, TypeScript, HTML, CSS, and Tailwind CSS. I also use Python and work with databases such as PostgreSQL, MySQL, and SQLite.",
        "I've worked on different types of projects, including websites, dashboards, games, and applications. I enjoy learning new technologies and improving the projects I build.",
        "I'm interested in working with other developers, contributing to projects, and taking on new challenges.",
      ],
      emailLabel: "Email",
      phoneLabel: "Phone",
    },

    process: {
      label: "Process",
      title: "How I approach a project",
      lead: "From the first idea to the final result, I focus on building something useful and easy to use.",
      steps: [
        {
          title: "Understand",
          text: "I figure out what the project needs, what features it should have, and how people will use it.",
        },
        {
          title: "Develop",
          text: "I build the interface and functionality using the technologies that fit the project.",
        },
        {
          title: "Improve",
          text: "I test the result, fix issues, and make changes until everything works as expected.",
        },
      ],
    },

    stack: {
      label: "Technologies",
      title: "Tools I work with",
      intro: "Technologies and tools I use across my projects.",
      stackTitle: "Languages and frameworks",
      toolsTitle: "Development tools",
      groups: [
        {
          title: "Code editors",
          tools: ["Visual Studio Code", "Cursor"],
        },
        {
          title: "Version control",
          tools: ["Git", "GitHub"],
        },
        {
          title: "Deployment",
          tools: ["Vercel", "Render"],
        },
        {
          title: "Databases",
          tools: ["PostgreSQL", "MySQL", "SQLite"],
        },
      ],
    },

    work: {
      label: "Projects",
      title: "Things I've built",
      intro: "A few projects I've worked on. More projects are available on GitHub.",
      linkLabel: "View project",
      more: "More projects on GitHub",
      items: [
        {
          title: "Hangmanoid",
          text: "A browser-based word guessing game.",
          kind: "Game",
        },
        {
          title: "Adminly",
          text: "An admin dashboard for managing data and workflows.",
          kind: "Dashboard",
        },
        {
          title: "Tasbeh.com",
          text: "A simple digital tasbeh counter.",
          kind: "Web app",
        },
        {
          title: "MYNEXTAPP",
          text: "A full-stack application built with Next.js.",
          kind: "Full-stack",
        },
      ],
    },

    contact: {
      label: "Contact",
      title: "Get in touch",
      intro: "Have an idea or want to work on a project together? Feel free to contact me.",
      socialsTitle: "Find me online",
      socials: [
        {
          label: "YouTube",
          handle: "@abdullohcoder",
          href: "https://youtube.com/@abdullohcoder",
        },
        {
          label: "Telegram",
          handle: "@abdullohabdumalikov05",
          href: "https://t.me/abdullohabdumalikov05",
        },
        {
          label: "GitHub",
          handle: "abdullohabdumalikov",
          href: "https://github.com/abdullohabdumalikov",
        },
      ],
      form: {
        title: "Send me a message",
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "abdulloh.coder05@gmail.com",
        phone: "Phone",
        optional: "optional",
        phonePlaceholder: "+998 99 955 97 37",
        message: "Message",
        messagePlaceholder: "Tell me about your project...",
        submit: "Send message",
        sending: "Sending...",
        invalid: "Please check the information you entered.",
        successTitle: "Message sent",
        successMessage: "Thanks for reaching out. I'll get back to you soon.",
        again: "Send another message",
        errorTitle: "Message not sent",
        errorMessage: "Something went wrong. Please try again or contact me directly.",
        networkError: "Connection failed. Please check your internet and try again.",
        fallbackButton: "Send by email",
        retry: "Try again",
      },
    },

    header: {
      hire: "Let's talk",
      menu: "Open menu",
      close: "Close menu",
    },

    footer: {
      note: "Built with Next.js and TypeScript.",
      top: "Back to top",
      sections: "Sections",
      kicker: "Have something in mind?",
    },

    common: {
      skip: "Skip to content",
      theme: "Toggle theme",
      lang: "Language",
    },
  },

  uz: {
    nav: {
      about: "Men haqimda",
      process: "Jarayon",
      stack: "Texnologiyalar",
      work: "Loyihalar",
      contact: "Aloqa",
    },
    hero: {
      eyebrow: "Full-stack dasturchi · O‘zbekiston",
      lead: `React va Next.js yordamida veb-saytlar va ilovalar yarataman. Admin panellar, o‘yinlar va turli web-loyihalar ustida ishlayman. ${new Date().getFullYear() - 2013} yoshdaman, dasturlash bilan 2023-yildan beri shug‘ullanaman.`,
      primary: "Loyihalarim",
      secondary: "GitHub",
    },
    about: {
      label: "Men haqimda",
      title: "Dasturlashni 10 yoshimda boshlaganman",
      facts: [
        { label: "Yosh", value: `${new Date().getFullYear() - 2013}` },
        { label: "Boshlagan yilim", value: "2023" },
        { label: "Loyihalar", value: "30+" },
        { label: "Manzil", value: "O‘zbekiston" },
      ],
      paragraphs: [
        `Men ${new Date().getFullYear() - 2013} yoshdaman. Dasturlashni 2023-yilda boshlaganman. Shu vaqt ichida 30 dan ortiq loyiha ustida ishladim: veb-saytlar, o‘yinlar, admin panellar va boshqa ilovalar.`,
        "Asosan JavaScript va TypeScript bilan ishlayman. React, Next.js va Tailwind CSS yordamida zamonaviy interfeyslar yarataman. Python va Lua tillaridan ham foydalanaman.",
        "Men uchun kodning tushunarli va tartibli bo‘lishi muhim. Saytlarni turli ekranlarda tekshiraman, xatolarni tuzataman va loyihalarni bosqichma-bosqich yaxshilayman.",
        "Yangi loyihalar, freelance ishlar va hamkorlik takliflarini ko‘rib chiqaman. Shu bilan birga, yangi texnologiyalarni o‘rganishda davom etaman.",
      ],
      emailLabel: "Email",
      phoneLabel: "Telefon",
    },
    process: {
      label: "Jarayon",
      title: "Ishlash jarayonim",
      lead: "Har bir loyihani rejalashtirishdan boshlayman, keyin ishlab chiqaman va sinovdan o‘tkazaman.",
      steps: [
        {
          title: "Rejalashtirish",
          text: "Loyihaning maqsadi, kerakli funksiyalar va foydalanuvchilar uchun qulayliklarni aniqlayman.",
        },
        {
          title: "Ishlab chiqish",
          text: "Loyihaning interfeysi va funksiyalarini yarataman. Kodni tartibli va qayta foydalanish mumkin bo‘lgan holatda saqlayman.",
        },
        {
          title: "Sinov va joylash",
          text: "Saytni telefon va kompyuterda tekshiraman, xatolarni tuzataman va internetga joylayman.",
        },
      ],
    },
    stack: {
      label: "Texnologiyalar",
      title: "Ishlatadigan texnologiyalarim",
      intro: "Loyihalarimda foydalanadigan dasturlash tillari, freymvorklar va vositalar.",
      stackTitle: "Tillar va freymvorklar",
      toolsTitle: "AI vositalari",
      groups: [
        {
          title: "AI yordamchilar",
          tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
        },
        {
          title: "Kod yozish",
          tools: ["GitHub Copilot", "Cursor", "Windsurf", "Replit"],
        },
        {
          title: "Rasm yaratish",
          tools: ["Midjourney", "DALL·E", "Adobe Firefly", "Stable Diffusion"],
        },
        {
          title: "Video yaratish",
          tools: ["Sora", "Runway", "Kling"],
        },
      ],
    },
    work: {
      label: "Loyihalar",
      title: "Loyihalarim",
      intro: "Quyida ayrim loyihalarim bilan tanishishingiz mumkin. Boshqa ishlarim GitHub profilimda.",
      linkLabel: "GitHub",
      more: "GitHub’dagi barcha loyihalar",
      items: [
        {
          title: "Hangmanoid",
          text: "So‘zlarni topishga asoslangan brauzer o‘yini.",
          kind: "O‘yin",
        },
        {
          title: "Adminly",
          text: "Ma’lumotlarni boshqarish uchun admin panel.",
          kind: "Admin panel",
        },
        {
          title: "Tasbeh.com",
          text: "Zikrlarni hisoblash uchun oddiy va qulay vosita.",
          kind: "Web-ilova",
        },
        {
          title: "MYNEXTAPP",
          text: "Next.js yordamida yaratilgan web-ilova.",
          kind: "Full-stack",
        },
      ],
    },
    contact: {
      label: "Aloqa",
      title: "Men bilan bog‘laning",
      intro: "Savolingiz, loyiha taklifingiz yoki hamkorlik g‘oyangiz bo‘lsa, menga yozing.",
      socialsTitle: "Ijtimoiy tarmoqlar",
      socials: [
        {
          label: "YouTube",
          handle: "@abdullohcoder",
          href: "https://youtube.com/@abdullohcoder",
        },
        {
          label: "Telegram",
          handle: "@abdullohabdumalikov05",
          href: "https://t.me/abdullohabdumalikov05",
        },
        {
          label: "GitHub",
          handle: "abdullohabdumalikov",
          href: "https://github.com/abdullohabdumalikov",
        },
      ],
      form: {
        title: "Xabar yuborish",
        name: "Ismingiz",
        namePlaceholder: "Ismingizni kiriting",
        email: "Email",
        emailPlaceholder: "abdulloh.coder05@gmail.com",
        phone: "Telefon",
        optional: "ixtiyoriy",
        phonePlaceholder: "+998 99 955 97 37",
        message: "Xabar",
        messagePlaceholder: "Xabaringizni yozing...",
        submit: "Yuborish",
        sending: "Yuborilmoqda…",
        invalid: "Maydonlarni to‘g‘ri to‘ldiring.",
        successTitle: "Xabar yuborildi",
        successMessage: "Rahmat! Xabaringiz menga yetib keldi. Imkon qadar tezroq javob beraman.",
        again: "Yana xabar yuborish",
        errorTitle: "Xatolik yuz berdi",
        errorMessage: "Xabar yuborilmadi. Iltimos, qayta urinib ko‘ring yoki email orqali bog‘laning.",
        networkError: "Server bilan aloqa o‘rnatilmadi. Internetni tekshirib, qayta urinib ko‘ring.",
        fallbackButton: "Email orqali yuborish",
        retry: "Qayta urinish",
      },
    },
    header: {
      hire: "Bog‘lanish",
      menu: "Menyuni ochish",
      close: "Menyuni yopish",
    },
    footer: {
      note: "Next.js va TypeScript yordamida yaratilgan.",
      top: "Yuqoriga",
      sections: "Bo‘limlar",
      kicker: "Yangi loyiha ustida ishlaymizmi?",
    },
    common: {
      skip: "Asosiy kontentga o‘tish",
      theme: "Mavzuni almashtirish",
      lang: "Til",
    },
  },


  ru: {
    nav: {
      about: "Обо мне",
      process: "Процесс",
      stack: "Технологии",
      work: "Проекты",
      contact: "Контакты",
    },
    hero: {
      eyebrow: "Full-stack разработчик · Узбекистан",
      lead: `Создаю сайты и веб-приложения с помощью React и Next.js. Работаю над играми, админ-панелями и другими веб-проектами. Мне ${new Date().getFullYear() - 2013} лет, программированием занимаюсь с 2023 года.`,
      primary: "Мои проекты",
      secondary: "GitHub",
    },
    about: {
      label: "Обо мне",
      title: "Начал программировать в 10 лет",
      facts: [
        { label: "Возраст", value: `${new Date().getFullYear() - 2013}` },
        { label: "Начало", value: "2023" },
        { label: "Проекты", value: "30+" },
        { label: "Страна", value: "Узбекистан" },
      ],
      paragraphs: [
        `Мне ${new Date().getFullYear() - 2013} лет. Я начал изучать программирование в 2023 году. За это время поработал над 30+ проектами: сайтами, играми, админ-панелями и веб-приложениями.`,
        "В основном работаю с JavaScript и TypeScript. Использую React, Next.js и Tailwind CSS для создания интерфейсов. Также работаю с Python и Lua.",
        "Для меня важно, чтобы код был понятным и аккуратным. Проверяю сайты на разных устройствах, исправляю ошибки и постепенно улучшаю свои проекты.",
        "Рассматриваю предложения по freelance-разработке и сотрудничеству. Продолжаю изучать новые технологии и развивать свои навыки.",
      ],
      emailLabel: "Email",
      phoneLabel: "Телефон",
    },
    process: {
      label: "Процесс",
      title: "Как я работаю над проектами",
      lead: "Каждый проект начинается с планирования, затем переходит к разработке и тестированию.",
      steps: [
        {
          title: "Планирование",
          text: "Определяю цель проекта, необходимые функции и то, насколько удобным он должен быть для пользователей.",
        },
        {
          title: "Разработка",
          text: "Создаю интерфейс и реализую необходимые функции. Стараюсь писать понятный код и использовать компоненты повторно.",
        },
        {
          title: "Тестирование и запуск",
          text: "Проверяю сайт на телефоне и компьютере, исправляю ошибки и публикую его в интернете.",
        },
      ],
    },
    stack: {
      label: "Технологии",
      title: "Технологии, которые я использую",
      intro: "Языки программирования, фреймворки и инструменты, которые использую в своих проектах.",
      stackTitle: "Языки и фреймворки",
      toolsTitle: "AI-инструменты",
      groups: [
        {
          title: "AI-помощники",
          tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
        },
        {
          title: "Разработка",
          tools: ["GitHub Copilot", "Cursor", "Windsurf", "Replit"],
        },
        {
          title: "Изображения",
          tools: ["Midjourney", "DALL·E", "Adobe Firefly", "Stable Diffusion"],
        },
        {
          title: "Видео",
          tools: ["Sora", "Runway", "Kling"],
        },
      ],
    },
    work: {
      label: "Проекты",
      title: "Мои проекты",
      intro: "Здесь представлены некоторые из моих работ. Другие проекты можно найти на GitHub.",
      linkLabel: "GitHub",
      more: "Все проекты на GitHub",
      items: [
        {
          title: "Hangmanoid",
          text: "Браузерная игра, в которой нужно угадывать слова.",
          kind: "Игра",
        },
        {
          title: "Adminly",
          text: "Админ-панель для управления данными.",
          kind: "Админ-панель",
        },
        {
          title: "Tasbeh.com",
          text: "Простой инструмент для подсчёта зикра.",
          kind: "Веб-приложение",
        },
        {
          title: "MYNEXTAPP",
          text: "Веб-приложение, созданное с помощью Next.js.",
          kind: "Full-stack",
        },
      ],
    },
    contact: {
      label: "Контакты",
      title: "Свяжитесь со мной",
      intro: "Есть вопрос, предложение или идея для проекта? Напишите мне.",
      socialsTitle: "Социальные сети",
      socials: [
        {
          label: "YouTube",
          handle: "@abdullohcoder",
          href: "https://youtube.com/@abdullohcoder",
        },
        {
          label: "Telegram",
          handle: "@abdullohabdumalikov05",
          href: "https://t.me/abdullohabdumalikov05",
        },
        {
          label: "GitHub",
          handle: "abdullohabdumalikov",
          href: "https://github.com/abdullohabdumalikov",
        },
      ],
      form: {
        title: "Отправить сообщение",
        name: "Ваше имя",
        namePlaceholder: "Введите ваше имя",
        email: "Email",


        emailPlaceholder: "abdulloh.coder05@gmail.com",
        phone: "Телефон",
        optional: "необязательно",
        phonePlaceholder: "+998 99 955 97 37",
        message: "Сообщение",
        messagePlaceholder: "Напишите ваше сообщение...",
        submit: "Отправить",
        sending: "Отправка…",
        invalid: "Пожалуйста, проверьте заполненные поля.",
        successTitle: "Сообщение отправлено",
        successMessage: "Спасибо! Ваше сообщение получено. Я постараюсь ответить как можно скорее.",
        again: "Отправить ещё сообщение",
        errorTitle: "Произошла ошибка",
        errorMessage: "Не удалось отправить сообщение. Попробуйте ещё раз или свяжитесь со мной по email.",
        networkError: "Не удалось подключиться к серверу. Проверьте интернет и попробуйте снова.",
        fallbackButton: "Отправить по email",
        retry: "Попробовать снова",
      },
    },
    header: {
      hire: "Связаться со мной",
      menu: "Открыть меню",
      close: "Закрыть меню",
    },
    footer: {
      note: "Создано с помощью Next.js и TypeScript.",
      top: "Наверх",
      sections: "Разделы",
      kicker: "Есть идея для проекта?",
    },
    common: {
      skip: "Перейти к основному содержимому",
      theme: "Сменить тему",
      lang: "Язык",
    },
  },

};

type SiteContextValue = {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  lang: Language;
  setLang: (language: Language) => void;
  t: TranslationContent;
};

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

const LANG_KEY = "portfolio-lang";
const THEME_KEY = "portfolio-theme";
const languages: Language[] = ["en", "uz", "ru"];
const languageListeners = new Set<() => void>();
const themeListeners = new Set<() => void>();

function subscribeLanguage(listener: () => void) {
  languageListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readLanguage(): Language {
  const stored = window.localStorage.getItem(LANG_KEY);
  if (stored && languages.includes(stored as Language)) return stored as Language;
  const current = document.documentElement.lang;
  if (current && languages.includes(current as Language)) return current as Language;
  return "en";
}

function setLanguage(language: Language) {
  window.localStorage.setItem(LANG_KEY, language);
  document.documentElement.lang = language;
  languageListeners.forEach((listener) => listener());
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    themeListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function setTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(THEME_KEY, theme);
  themeListeners.forEach((listener) => listener());
}

function toggleTheme() {
  setTheme(readTheme() === "dark" ? "light" : "dark");
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLanguage, readLanguage, () => "en" as Language);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as ThemeMode);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      lang,
      setLang: setLanguage,
      t: translations[lang],
    }),
    [lang, theme]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within a SiteProvider");
  }
  return context;
}
