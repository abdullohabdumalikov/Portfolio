"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type ThemeMode = "dark" | "light";
export type Language = "en" | "uz" | "ru";

type TranslationContent = {
    nav: Record<string, string>;
    hero: {
        kicker: string;
        name: string;
        role: string;
        projectButton: string;
        githubButton: string;
    };
    about: {
        title: string;
        paragraphs: string[];
        emailLabel: string;
        phoneLabel: string;
    };
    technologies: {
        title: string;
        description: string;
        label: string;
        groups: Array<{ title: string; description: string; tools: string[]; panelTitle: string }>;
    };
    projects: {
        title: string;
        subtitle: string;
        nextLabel: string;
        prevLabel: string;
    };
    contact: {
        title: string;
        subtitle: string;
        socialsTitle: string;
        socials: Array<{ label: string; href: string }>;
        form: {
            title: string;
            fullName: string;
            email: string;
            message: string;
            placeholderName: string;
            placeholderEmail: string;
            placeholderMessage: string;
            submit: string;
            sending: string;
            successTitle: string;
            successMessage: string;
            successButton: string;
            errorTitle: string;
            errorMessage: string;
            fallbackNote: string;
            fallbackButton: string;
            retryButton: string;
            errors: Record<string, string>;
        };
    };
    header: {
        hire: string;
        menuLabel: string;
    };
    common: {
        skip: string;
        theme: string;
        lang: string;
    };
};

const translations: Record<Language, TranslationContent> = {
    en: {
        nav: { home: "Home", about: "About", technologies: "Technologies", projects: "Projects", contact: "Contact" },
        hero: { kicker: "Hi I am", name: "Abdulloh Abdumalikov", role: "Fullstack & AI Specialist", projectButton: "View Projects", githubButton: "Github" },
        about: {
            title: "01 // ABOUT",
            paragraphs: [
                "Age is just a number, but experience is earned. I’m a 13-year-old developer and IT enthusiast who started this journey at the age of 10. Over the past 3 years, I have dedicated myself to learning modern technologies, improving my skills, and building real-world digital projects.",
                "What started as curiosity about websites and applications quickly turned into a strong passion for programming and technology. Since then, I have successfully developed 30+ projects, ranging from responsive websites to modern frontend applications and interactive user interfaces.",
                "I work with technologies such as HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Python and more. I enjoy transforming ideas into clean, functional, and visually engaging digital experiences while continuously exploring new tools, libraries, and development trends.",
                "I’m always looking for new challenges, creative opportunities, and ways to grow as a developer. My goal is to keep building impactful projects, expand my knowledge, and become a highly skilled full-stack engineer in the future.",
            ],
            emailLabel: "Email",
            phoneLabel: "Phone",
        },
        technologies: {
            title: "02 // TECHNOLOGIES",
            description: "I use modern and efficient technologies to build high-quality web applications. My technology stack is carefully selected to ensure clean code, strong performance, and scalability.",
            label: "AI TOOLS",
            groups: [
                { title: "Text AI", description: "Chat & research", panelTitle: "Text AI tools", tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"] },
                { title: "Code AI", description: "Build & debug", panelTitle: "Code AI tools", tools: ["GitHub Copilot", "Cursor", "Windsurf", "Replit"] },
                { title: "Image AI", description: "Generate & edit", panelTitle: "Image AI tools", tools: ["Midjourney", "DALL·E", "Adobe Firefly", "Stable Diffusion"] },
                { title: "Video AI", description: "Script & motion", panelTitle: "Video AI tools", tools: ["Sora", "Runway", "Kling"] },
            ],
        },
        projects: { title: "03 // PROJECTS", subtitle: "GitHub addresses of my projects", nextLabel: "Next project", prevLabel: "Previous project" },
        contact: {
            title: "04 // LET'S WORK TOGETHER",
            subtitle: "Have a project in mind? Let’s make it real.",
            socialsTitle: "MY SOCIALS",
            socials: [
                { label: "@abdullohcoder", href: "https://youtube.com/@abdullohcoder" },
                { label: "@abdullohabdumalikov05", href: "https://t.me/abdullohabdumalikov05" },
                { label: "abdullohabdumalikov", href: "https://github.com/abdullohabdumalikov" },
            ],
            form: {
                title: "START A CONVERSATION",
                fullName: "Full name",
                email: "Email",
                message: "Message",
                placeholderName: "FULL NAME",
                placeholderEmail: "E-MAIL",
                placeholderMessage: "MESSAGE",
                submit: "SEND MESSAGE",
                sending: "SENDING",
                successTitle: "SENT!",
                successMessage: "Your message was sent successfully through Telegram. I will reply soon!",
                successButton: "SEND AGAIN",
                errorTitle: "SOMETHING WENT WRONG",
                errorMessage: "Please check your input and try again.",
                fallbackNote: "No worries! You can still send it directly via email using the button below:",
                fallbackButton: "SEND VIA EMAIL",
                retryButton: "TRY AGAIN",
                errors: {
                    name: "Please enter your full name.",
                    email: "Please enter a valid email.",
                    message: "Please enter your message.",
                },
            },
        },
        header: { hire: "Hire me", menuLabel: "Toggle navigation menu" },
        common: { skip: "Skip to content", theme: "Theme", lang: "Language" },
    },
    uz: {
        nav: { home: "Bosh sahifa", about: "Haqida", technologies: "Texnologiyalar", projects: "Loyihalar", contact: "Aloqa" },
        hero: { kicker: "Men", name: "Abdulloh Abdumalikov", role: "Fullstack va AI mutaxassisi", projectButton: "Loyihalarni ko'rish", githubButton: "Github" },
        about: {
            title: "01 // HAQIDA",
            paragraphs: [
                "Yosh faqat raqam, lekin tajriba esa orttiriladi. Men 13 yoshli dasturchi va ITga ishtiyoqli bo‘laman; bu yo‘lni 10 yoshimda boshladim. O‘tgan 3 yil ichida men zamonaviy texnologiyalarni o‘rganishga, ko‘nikmalarimni oshirishga va haqiqiy loyihalarda ishlashga bag‘ishladim.",
                "Veb-saytlar va ilovalar haqidagi qiziqishim tez orada dasturlash va texnologiyaga bo‘lgan kuchli muhabbatga aylandi. O‘shandan beri men 30+ ta loyihani amalga oshirdim: javob beruvchi saytlardan tortib zamonaviy frontend ilovalari va interaktiv interfeyslar gacha.",
                "Men HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Python va boshqa texnologiyalar bilan ishlayman. Men g‘oyalarni toza, funksional va ko‘rish uchun ajoyib raqamli tajribaga aylantirishni yoqtiraman va yangi vositalar, kutubxonalar va innovatsiyalarni o‘rganishda davom etaman.",
                "Men har doim yangi qiyinchiliklar, ijodiy imkoniyatlar va o‘sib borayotgan dasturchi sifatida o‘sish yo‘llarini qidiraman. Mening maqsadim ta’sirli loyihalarni yaratishda davom etish, bilimlarimni kengaytirish va kelajakda yuqori malakali full-stack muhandis bo‘lishdir.",
            ],
            emailLabel: "Email",
            phoneLabel: "Telefon",
        },
        technologies: {
            title: "02 // TEHNOLOGIYALAR",
            description: "Men yuqori sifatli veb-ilovalar yaratish uchun zamonaviy va samarali texnologiyalaridan foydalanaman. Mening texnologik to‘plamim toza kod, yuqori ishlash va masshtablanish uchun ehtiyotkorlik bilan tanlangan.",
            label: "AI VOSITALARI",
            groups: [
                { title: "Matn AI", description: "Chat va tadqiqot", panelTitle: "Matn AI vositalari", tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"] },
                { title: "Kod AI", description: "Yarating va tuzating", panelTitle: "Kod AI vositalari", tools: ["GitHub Copilot", "Cursor", "Windsurf", "Replit"] },
                { title: "Rasm AI", description: "Yaratish va tahrirlash", panelTitle: "Rasm AI vositalari", tools: ["Midjourney", "DALL·E", "Adobe Firefly", "Stable Diffusion"] },
                { title: "Video AI", description: "Ssenariy va harakat", panelTitle: "Video AI vositalari", tools: ["Sora", "Runway", "Kling"] },
            ],
        },
        projects: { title: "03 // LOYIHALAR", subtitle: "Mening loyihalarimning GitHub manzillari", nextLabel: "Keyingi loyiha", prevLabel: "Oldingi loyiha" },
        contact: {
            title: "04 // KELING, BIRGA ISHLAYLIK",
            subtitle: "Maqsadli loyiha bormi? Keling, uni haqiqatga aylantiraylik.",
            socialsTitle: "MENING IJTIMOIY TIZIMLARIM",
            socials: [
                { label: "@abdullohcoder", href: "https://youtube.com/@abdullohcoder" },
                { label: "@abdullohabdumalikov05", href: "https://t.me/abdullohabdumalikov05" },
                { label: "abdullohabdumalikov", href: "https://github.com/abdullohabdumalikov" },
            ],
            form: {
                title: "SUHBAT BOSHLASH",
                fullName: "To‘liq ismingiz",
                email: "Email",
                message: "Xabar",
                placeholderName: "TO‘LIQ ISM",
                placeholderEmail: "E-MAIL",
                placeholderMessage: "XABAR",
                submit: "XABAR YUBORISH",
                sending: "YUBORILMOQDA",
                successTitle: "YUBORILDI!",
                successMessage: "Xabaringiz Telegram orqali muvaffaqiyatli yuborildi. Tez orada javob beraman!",
                successButton: "YANA YUBORISH",
                errorTitle: "XATOLIK YUZ BERDI",
                errorMessage: "Iltimos, ma’lumotlarni tekshirib, qayta urining.",
                fallbackNote: "Xavotirlanmang! Quyidagi tugmani bosib, xabarni bevosita email orqali jo‘natishingiz mumkin:",
                fallbackButton: "EMAIL ORQALI YUBORISH",
                retryButton: "QAYTADAN URINISH",
                errors: {
                    name: "Iltimos, to‘liq ismingizni kiriting.",
                    email: "Iltimos, to‘g‘ri email kiriting.",
                    message: "Iltimos, xabar matnini kiriting.",
                },
            },
        },
        header: { hire: "Menga murojaat qiling", menuLabel: "Navigatsiya menyusini ochish" },
        common: { skip: "Kontentga o‘tish", theme: "Mavzu", lang: "Til" },
    },
    ru: {
        nav: { home: "Главная", about: "Обо мне", technologies: "Технологии", projects: "Проекты", contact: "Контакты" },
        hero: { kicker: "Я", name: "Абдулло Абдумаликов", role: "Fullstack и AI-специалист", projectButton: "Смотреть проекты", githubButton: "Github" },
        about: {
            title: "01 // О БО МНЕ",
            paragraphs: [
                "Возраст — всего лишь число, но опыт приобретается. Я 13-летний разработчик и энтузиаст ИТ, который начал этот путь в возрасте 10 лет. За последние 3 года я посвятил себя изучению современных технологий, совершенствованию навыков и созданию реальных цифровых проектов.",
                "То, что начиналось как любопытство к сайтам и приложениям, быстро превратилось в сильную страсть к программированию и технологиям. С тех пор я успешно реализовал более 30 проектов — от адаптивных сайтов до современных frontend-приложений и интерактивных пользовательских интерфейсов.",
                "Я работаю с HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Python и другими технологиями. Мне нравится превращать идеи в чистые, функциональные и визуально привлекательные цифровые впечатления, постоянно исследуя новые инструменты, библиотеки и тренды разработки.",
                "Я всегда ищу новые вызовы, творческие возможности и способы расти как разработчик. Моя цель — продолжать создавать impactful-проекты, расширять свои знания и в будущем стать высококвалифицированным full-stack-инженером.",
            ],
            emailLabel: "Email",
            phoneLabel: "Телефон",
        },
        technologies: {
            title: "02 // ТЕХНОЛОГИИ",
            description: "Я использую современные и эффективные технологии для создания высококачественных веб-приложений. Мой стек технологий тщательно подобран для чистого кода, высокой производительности и масштабируемости.",
            label: "AI ИНСТРУМЕНТЫ",
            groups: [
                { title: "Текстовый AI", description: "Чат и исследования", panelTitle: "Инструменты текстового AI", tools: ["ChatGPT", "Claude", "Gemini", "Perplexity"] },
                { title: "Кодовый AI", description: "Разработка и отладка", panelTitle: "Инструменты кодового AI", tools: ["GitHub Copilot", "Cursor", "Windsurf", "Replit"] },
                { title: "Изображения AI", description: "Генерация и редактирование", panelTitle: "Инструменты AI для изображений", tools: ["Midjourney", "DALL·E", "Adobe Firefly", "Stable Diffusion"] },
                { title: "Видео AI", description: "Сценарии и анимация", panelTitle: "Инструменты видео AI", tools: ["Sora", "Runway", "Kling"] },
            ],
        },
        projects: { title: "03 // ПРОЕКТЫ", subtitle: "GitHub-адреса моих проектов", nextLabel: "Следующий проект", prevLabel: "Предыдущий проект" },
        contact: {
            title: "04 // ДАВАЙТЕ РАБОТАТЬ ВМЕСТЕ",
            subtitle: "Есть проект в голове? Давайте воплотим его в жизнь.",
            socialsTitle: "МОИ СОЦСЕТИ",
            socials: [
                { label: "@abdullohcoder", href: "https://youtube.com/@abdullohcoder" },
                { label: "@abdullohabdumalikov05", href: "https://t.me/abdullohabdumalikov05" },
                { label: "abdullohabdumalikov", href: "https://github.com/abdullohabdumalikov" },
            ],
            form: {
                title: "НАЧАТЬ ОБЩЕНИЕ",
                fullName: "Полное имя",
                email: "Email",
                message: "Сообщение",
                placeholderName: "ПОЛНОЕ ИМЯ",
                placeholderEmail: "E-MAIL",
                placeholderMessage: "СООБЩЕНИЕ",
                submit: "ОТПРАВИТЬ СООБЩЕНИЕ",
                sending: "ОТПРАВКА",
                successTitle: "ОТПРАВЛЕНО!",
                successMessage: "Ваше сообщение успешно отправлено через Telegram. Я скоро отвечу!",
                successButton: "ОТПРАВИТЬ ЕЩЁ РАЗ",
                errorTitle: "ЧТО-ТО ПОШЛО НЕ ТАК",
                errorMessage: "Проверьте данные и попробуйте ещё раз.",
                fallbackNote: "Не волнуйтесь! Вы всё ещё можете отправить его напрямую по электронной почте, используя кнопку ниже:",
                fallbackButton: "ОТПРАВИТЬ ПО EMAIL",
                retryButton: "ПОВТОРИТЬ",
                errors: {
                    name: "Пожалуйста, введите ваше полное имя.",
                    email: "Пожалуйста, введите корректный email.",
                    message: "Пожалуйста, введите сообщение.",
                },
            },
        },
        header: { hire: "Нанять меня", menuLabel: "Переключить меню навигации" },
        common: { skip: "Перейти к содержимому", theme: "Тема", lang: "Язык" },
    },
};

type SiteContextValue = {
    theme: ThemeMode;
    toggleTheme: () => void;
    lang: Language;
    setLang: (language: Language) => void;
    t: TranslationContent;
};

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<ThemeMode>("dark");
    const [lang, setLang] = useState<Language>("en");

    useEffect(() => {
        const storedTheme = window.localStorage.getItem("portfolio-theme") as ThemeMode | null;
        const storedLang = window.localStorage.getItem("portfolio-lang") as Language | null;
        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

        const initialTheme = storedTheme ?? (prefersLight ? "light" : "dark");
        const initialLang = storedLang ?? "en";

        setTheme(initialTheme);
        setLang(initialLang);
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.lang = lang;
        window.localStorage.setItem("portfolio-theme", theme);
        window.localStorage.setItem("portfolio-lang", lang);
    }, [theme, lang]);

    const value = useMemo(
        () => ({
            theme,
            toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
            lang,
            setLang,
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
