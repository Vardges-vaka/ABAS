import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Signature from './components/Signature.jsx';
import MenuSection from './components/MenuSection.jsx';
import OrderSection from './components/OrderSection.jsx';
import VisitSection from './components/VisitSection.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { BasketIcon, PhoneIcon, PinIcon } from './components/icons.jsx';
import { links, strings } from './i18n.js';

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

// Reveal sections as they scroll into view.
function useReveal(lang) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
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
      { threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const isOpen = useDubaiOpenStatus();
  const t = strings[lang];

  useReveal(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'مطعم البيت السوري | Al Bait Al Soory — أرجان، دبي'
        : 'Al Bait Al Soory | مطعم البيت السوري — Arjan, Dubai';
  }, [lang]);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const addToCart = (id) =>
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  const increment = addToCart;
  const decrement = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  const removeItem = (id) =>
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  const clearCart = () => setCart({});

  return (
    <div className="app">
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero t={t} isOpen={isOpen} />
        <Signature t={t} />
        <MenuSection t={t} lang={lang} onAdd={addToCart} />
        <OrderSection t={t} lang={lang} />
        <VisitSection t={t} isOpen={isOpen} />
      </main>

      <Footer t={t} lang={lang} />

      <CartDrawer
        t={t}
        lang={lang}
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onIncrement={increment}
        onDecrement={decrement}
        onRemove={removeItem}
        onClear={clearCart}
      />

      <nav className="mobile-bar" aria-label={t.mobileBar.order}>
        <a href={links.phoneHref}>
          <PhoneIcon /> {t.mobileBar.call}
        </a>
        <button type="button" onClick={() => setCartOpen(true)}>
          <BasketIcon /> {t.mobileBar.order}
          {cartCount > 0 && <span className="basket-count">{cartCount}</span>}
        </button>
        <a href={links.directions} target="_blank" rel="noreferrer">
          <PinIcon /> {t.mobileBar.directions}
        </a>
      </nav>
    </div>
  );
}
