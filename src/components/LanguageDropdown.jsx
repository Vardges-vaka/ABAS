import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from './icons.jsx';
import { languages } from '../i18n.js';

// Custom language dropdown with rectangular flag images, modeled on the
// Vkusno site picker. Flag images instead of emoji so they render on
// Windows too. Keyboard: arrows move, Enter or Space selects, Escape
// closes, Home and End jump to the first and last language.
export default function LanguageDropdown({ t, lang, onLangChange }) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(() =>
    Math.max(0, languages.findIndex((language) => language.id === lang)),
  );
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const current = languages.find((language) => language.id === lang) || languages[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open && optionRefs.current[highlight]) {
      optionRefs.current[highlight].focus();
    }
  }, [open, highlight]);

  const openPanel = () => {
    setHighlight(Math.max(0, languages.findIndex((language) => language.id === lang)));
    setOpen(true);
  };

  const closePanel = (refocus) => {
    setOpen(false);
    if (refocus && buttonRef.current) buttonRef.current.focus();
  };

  const select = (id) => {
    onLangChange(id);
    closePanel(true);
  };

  const onButtonKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      openPanel();
    }
  };

  const onPanelKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePanel(true);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((value) => (value + 1) % languages.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((value) => (value - 1 + languages.length) % languages.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setHighlight(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setHighlight(languages.length - 1);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <span className="lang-dropdown" ref={wrapRef}>
      <button
        type="button"
        ref={buttonRef}
        className="lang-dropdown-btn"
        onClick={() => (open ? closePanel(false) : openPanel())}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.languageLabel}: ${current.label}`}
        title={`${t.languageLabel}: ${current.label}`}
      >
        <img
          className="lang-flag"
          src={current.flag}
          alt={current.flagAlt}
          width="30"
          height="20"
          loading="lazy"
        />
        <ChevronDownIcon size={15} />
      </button>
      {open && (
        <span
          className="lang-dropdown-panel"
          role="listbox"
          aria-label={t.languageLabel}
          onKeyDown={onPanelKeyDown}
        >
          {languages.map((language, index) => (
            <button
              key={language.id}
              type="button"
              role="option"
              aria-selected={language.id === lang}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              className={`lang-dropdown-option${language.id === lang ? ' is-selected' : ''}${
                index === highlight ? ' is-highlighted' : ''
              }`}
              onClick={() => select(language.id)}
              onMouseEnter={() => setHighlight(index)}
            >
              <img
                className="lang-flag lang-flag-lg"
                src={language.flag}
                alt={language.flagAlt}
                width="40"
                height="27"
                loading="lazy"
              />
              <span>{language.label}</span>
            </button>
          ))}
        </span>
      )}
    </span>
  );
}
