import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import OrderModal from './components/OrderModal.jsx';
import DishDetailModal from './components/DishDetailModal.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import About from './pages/About.jsx';
import Order from './pages/Order.jsx';
import Visit from './pages/Visit.jsx';
import Privacy from './pages/Privacy.jsx';
import Faq from './pages/Faq.jsx';
import { PhoneIcon, FlameIcon, PinIcon, WhatsAppIcon } from './components/icons.jsx';
import { links, strings } from './i18n.js';

const pageTitles = {
  en: {
    home: 'Al Bait Al Soory | Syrian Restaurant in Arjan, Dubai',
    menu: 'Menu | Al Bait Al Soory, Arjan Dubai',
    about: 'About Us | Al Bait Al Soory, Arjan Dubai',
    order: 'Order | Al Bait Al Soory, Arjan Dubai',
    visit: 'Visit Us | Al Bait Al Soory, Arjan Dubai',
    privacy: 'Privacy Policy | Al Bait Al Soory, Arjan Dubai',
    faq: 'FAQ | Al Bait Al Soory, Arjan Dubai',
  },
  ar: {
    home: 'مطعم البيت السوري | مطعم سوري في أرجان، دبي',
    menu: 'القائمة | مطعم البيت السوري، أرجان دبي',
    about: 'من نحن | مطعم البيت السوري، أرجان دبي',
    order: 'اطلب الآن | مطعم البيت السوري، أرجان دبي',
    visit: 'زورونا | مطعم البيت السوري، أرجان دبي',
    privacy: 'سياسة الخصوصية | مطعم البيت السوري، أرجان دبي',
    faq: 'الأسئلة الشائعة | مطعم البيت السوري، أرجان دبي',
  },
  ru: {
    home: 'Al Bait Al Soory | Сирийский ресторан в Арджане, Дубай',
    menu: 'Меню | Al Bait Al Soory, Арджан, Дубай',
    about: 'О нас | Al Bait Al Soory, Арджан, Дубай',
    order: 'Заказать | Al Bait Al Soory, Арджан, Дубай',
    visit: 'Как нас найти | Al Bait Al Soory, Арджан, Дубай',
    privacy: 'Политика конфиденциальности | Al Bait Al Soory, Арджан, Дубай',
    faq: 'Частые вопросы | Al Bait Al Soory, Арджан, Дубай',
  },
  hi: {
    home: 'Al Bait Al Soory | अर्जान, दुबई में सीरियाई रेस्टोरेंट',
    menu: 'मेनू | Al Bait Al Soory, अर्जान दुबई',
    about: 'हमारे बारे में | Al Bait Al Soory, अर्जान दुबई',
    order: 'ऑर्डर करें | Al Bait Al Soory, अर्जान दुबई',
    visit: 'हमसे मिलें | Al Bait Al Soory, अर्जान दुबई',
    privacy: 'गोपनीयता नीति | Al Bait Al Soory, अर्जान दुबई',
    faq: 'अक्सर पूछे जाने वाले प्रश्न | Al Bait Al Soory, अर्जान दुबई',
  },
};

const routeIds = ['menu', 'about', 'order', 'visit', 'privacy', 'faq'];

function routeFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  return routeIds.includes(hash) ? hash : 'home';
}

// Open daily 1:00 PM to 1:00 AM, Asia/Dubai time.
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

// Fade in .reveal elements as they enter the viewport. A MutationObserver
// also picks up elements added later, for example menu search results.
function useReveal(deps) {
  useEffect(() => {
    const revealAll = () => {
      document
        .querySelectorAll('.reveal:not(.is-visible)')
        .forEach((el) => el.classList.add('is-visible'));
    };
    if (!('IntersectionObserver' in window)) {
      revealAll();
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
    const watch = () => {
      document
        .querySelectorAll('.reveal:not(.is-visible)')
        .forEach((el) => observer.observe(el));
    };
    watch();
    let mutations;
    if ('MutationObserver' in window) {
      mutations = new MutationObserver(watch);
      mutations.observe(document.body, { childList: true, subtree: true });
    }
    return () => {
      observer.disconnect();
      if (mutations) mutations.disconnect();
    };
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
    if (['en', 'ar', 'ru', 'hi'].includes(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const [route, setRoute] = useState(routeFromHash);
  const [selectedDish, setSelectedDish] = useState(null);
  const [detailDish, setDetailDish] = useState(null);
  const isOpen = useDubaiOpenStatus();
  const t = strings[lang];

  useEffect(() => {
    const onHashChange = () => {
      setRoute(routeFromHash());
      setSelectedDish(null);
      setDetailDish(null);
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

  const closeModal = useCallback(() => setSelectedDish(null), []);
  const closeDetail = useCallback(() => setDetailDish(null), []);
  const pageProps = { t, lang, isOpen, onOrder: setSelectedDish, onDetails: setDetailDish };

  return (
    <div className="app">
      <Header
        t={t}
        lang={lang}
        route={route}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onLangChange={setLang}
      />

      <main key={route}>
        {route === 'home' && <Home {...pageProps} />}
        {route === 'menu' && <Menu {...pageProps} />}
        {route === 'about' && <About {...pageProps} />}
        {route === 'order' && <Order {...pageProps} />}
        {route === 'visit' && <Visit {...pageProps} />}
        {route === 'privacy' && <Privacy {...pageProps} />}
        {route === 'faq' && <Faq {...pageProps} />}
      </main>

      <Footer t={t} lang={lang} />

      <a
        className="whatsapp-float"
        href={links.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={t.common.whatsappChat}
        title={t.common.whatsappChat}
      >
        <WhatsAppIcon size={29} />
      </a>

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

      {selectedDish && (
        <OrderModal item={selectedDish} t={t} lang={lang} onClose={closeModal} />
      )}

      {detailDish && (
        <DishDetailModal item={detailDish} t={t} lang={lang} onClose={closeDetail} />
      )}
    </div>
  );
}
