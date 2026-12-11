import { useCallback, useEffect, useState } from 'react';
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import OrderModal from './components/OrderModal.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Dish from './pages/Dish.jsx';
import About from './pages/About.jsx';
import Order from './pages/Order.jsx';
import Visit from './pages/Visit.jsx';
import Privacy from './pages/Privacy.jsx';
import Faq from './pages/Faq.jsx';
import NotFound from './pages/NotFound.jsx';
import { PhoneIcon, FlameIcon, PinIcon, WhatsAppIcon } from './components/icons.jsx';
import { links, strings } from './i18n.js';
import {
  LANGS,
  isLang,
  langFromPath,
  pathFor,
  savedLang,
  switchLangPath,
} from './routing.js';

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

// The root path goes to the visitor's saved language. Old hash links
// such as #/menu land on the equivalent real path.
function RootRedirect() {
  const location = useLocation();
  const lang = savedLang();
  const legacy = location.hash.replace(/^#\/?/, '').split(/[?]/)[0];
  const known = ['menu', 'about', 'order', 'visit', 'privacy', 'faq'];
  const rest = known.includes(legacy) ? legacy : '';
  return <Navigate to={pathFor(lang, rest)} replace />;
}

// Header nav id for the current path, so the active link is highlighted.
// Dish pages count as part of the menu.
function routeIdFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length < 2 || !isLang(segments[0])) return 'home';
  return segments[1];
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(initialTheme);
  const [selectedDish, setSelectedDish] = useState(null);
  const isOpen = useDubaiOpenStatus();

  // The language lives in the URL. Unknown prefixes (404 URLs) fall back
  // to the saved language for the shell around the 404 page.
  const lang = langFromPath(location.pathname);
  const route = routeIdFromPath(location.pathname);
  const t = strings[lang];

  // Scroll to the top and close the order popup on every navigation.
  useEffect(() => {
    setSelectedDish(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('abas-lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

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

  useReveal([lang, location.pathname]);

  const closeModal = useCallback(() => setSelectedDish(null), []);
  const pageProps = { t, lang, isOpen, onOrder: setSelectedDish };

  // Switching language keeps the visitor on the same page, dish included.
  const onLangChange = (newLang) => {
    if (newLang !== lang) {
      navigate(switchLangPath(location.pathname, newLang));
    }
  };

  return (
    <div className="app">
      <Header
        t={t}
        lang={lang}
        route={route}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onLangChange={onLangChange}
      />

      <main key={location.pathname}>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          {LANGS.map((code) => (
            <Route key={code} path={`/${code}`}>
              <Route index element={<Home {...pageProps} />} />
              <Route path="menu" element={<Menu {...pageProps} />} />
              <Route path="menu/:dishId" element={<Dish {...pageProps} />} />
              <Route path="about" element={<About {...pageProps} />} />
              <Route path="order" element={<Order {...pageProps} />} />
              <Route path="visit" element={<Visit {...pageProps} />} />
              <Route path="privacy" element={<Privacy {...pageProps} />} />
              <Route path="faq" element={<Faq {...pageProps} />} />
              <Route path="*" element={<NotFound t={t} lang={lang} />} />
            </Route>
          ))}
          <Route path="*" element={<NotFound t={t} lang={lang} />} />
        </Routes>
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
        <Link
          to={pathFor(lang, 'order')}
          className={route === 'order' ? 'is-active' : ''}
        >
          <FlameIcon /> {t.mobileBar.order}
        </Link>
        <a href={links.directions} target="_blank" rel="noreferrer">
          <PinIcon /> {t.mobileBar.directions}
        </a>
      </nav>

      {selectedDish && (
        <OrderModal item={selectedDish} t={t} lang={lang} onClose={closeModal} />
      )}
    </div>
  );
}
