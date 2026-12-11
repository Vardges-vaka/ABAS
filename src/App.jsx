import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import About from './pages/About.jsx';
import Order from './pages/Order.jsx';
import Visit from './pages/Visit.jsx';
import { PhoneIcon, FlameIcon, PinIcon } from './components/icons.jsx';
import { links, strings } from './i18n.js';

const pageTitles = {
  en: {
    home: 'Al Bait Al Soory | مطعم البيت السوري — Arjan, Dubai',
    menu: 'Menu — Al Bait Al Soory, Arjan Dubai',
    about: 'About — Al Bait Al Soory, Arjan Dubai',
    order: 'Order — Al Bait Al Soory, Arjan Dubai',
    visit: 'Visit Us — Al Bait Al Soory, Arjan Dubai',
  },
  ar: {
    home: 'مطعم البيت السوري | Al Bait Al Soory — أرجان، دبي',
    menu: 'القائمة — مطعم البيت السوري، أرجان دبي',
    about: 'من نحن — مطعم البيت السوري، أرجان دبي',
    order: 'اطلب الآن — مطعم البيت السوري، أرجان دبي',
    visit: 'زورونا — مطعم البيت السوري، أرجان دبي',
  },
};

function routeFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  return ['menu', 'about', 'order', 'visit'].includes(hash) ? hash : 'home';
}

// Open daily 1:00 PM – 1:00 AM, Asia/Dubai time.
function useDubaiOpenStatus() {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const check = () => {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dubai',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
      const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      const minutes = hour * 60 + minute;
      setIsOpen(minutes >= 13 * 60 || minutes < 1 * 60);
    };
    check();
    const id = window.setInterval(check, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return isOpen;
}

function useReveal(deps) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function initialTheme() {
  try {
    const saved = window.localStorage.getItem('abas-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  // Brand default is the charcoal dark theme.
  return 'dark';
}

function initialLang() {
  try {
    const saved = window.localStorage.getItem('abas-lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const [route, setRoute] = useState(routeFromHash);
  const isOpen = useDubaiOpenStatus();
  const t = strings[lang];

  useEffect(() => {
    const onHashChange = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitles[lang][route];
    try {
      window.localStorage.setItem('abas-lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang, route]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#faf3e7' : '#12100d');
    try {
      window.localStorage.setItem('abas-theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useReveal([lang, route]);

  const pageProps = { t, lang, isOpen };

  return (
    <div className="app">
      <Header
        t={t}
        route={route}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
      />

      <main key={route}>
        {route === 'home' && <Home {...pageProps} />}
        {route === 'menu' && <Menu {...pageProps} />}
        {route === 'about' && <About {...pageProps} />}
        {route === 'order' && <Order {...pageProps} />}
        {route === 'visit' && <Visit {...pageProps} />}
      </main>

      <Footer t={t} lang={lang} />

      <nav className="mobile-bar" aria-label={t.mobileBar.order}>
        <a href={links.phoneHref}>
          <PhoneIcon /> {t.mobileBar.call}
        </a>
        <a href="#/order" className={route === 'order' ? 'is-active' : ''}>
          <FlameIcon /> {t.mobileBar.order}
        </a>
        <a href={links.directions} target="_blank" rel="noreferrer">
          <PinIcon /> {t.mobileBar.directions}
        </a>
      </nav>
    </div>
  );
}
