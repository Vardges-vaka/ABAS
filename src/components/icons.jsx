// Inline SVG logo and icons — no binary assets.

export function LogoMark({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Al Bait Al Soory house logo"
      className="logo-mark"
    >
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8c476" />
          <stop offset="55%" stopColor="#c9973f" />
          <stop offset="100%" stopColor="#9a6f24" />
        </linearGradient>
      </defs>
      {/* House outline */}
      <path
        d="M32 5 L58 28 V57 a2 2 0 0 1 -2 2 H8 a2 2 0 0 1 -2 -2 V28 Z"
        fill="none"
        stroke="url(#logo-gold)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Flame chimney */}
      <path
        d="M45 14 c2.5 3 2.5 6 0 8.5 c-2.5-2.5-2.5-5.5 0-8.5 Z"
        fill="#c93b2a"
      />
      {/* Letter S */}
      <path
        d="M40.5 32.5 c-1.6-2.6-4.6-3.9-7.8-3.4 c-3.7.6-6 3-5.7 6 .3 2.8 2.6 4.2 5.4 4.9 l3.4.9 c2.6.7 4.4 2 4.6 4.4 c.2 3-2.2 5.4-6 5.9 c-3.4.5-6.6-.8-8.3-3.6"
        fill="none"
        stroke="url(#logo-gold)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FlameIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2c1.2 3.4-.4 5.2-2 7C8.6 10.6 7 12.3 7 15a5 5 0 0 0 10 0c0-1.8-.8-3.2-1.8-4.6-.4 1-1 1.8-2 2.3.6-3.4-.2-7.6-1.2-10.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ClockIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function PhoneIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M6.6 3.2c.5-.5 1.3-.5 1.8 0l1.9 2c.5.5.5 1.2 0 1.7L9.1 8.1a13.6 13.6 0 0 0 6.8 6.8l1.2-1.2c.5-.5 1.2-.5 1.7 0l2 1.9c.5.5.5 1.3 0 1.8l-1 1c-.6.6-1.4.9-2.2.7C10.9 17.9 6.1 13.1 4.9 6.4c-.2-.8.1-1.6.7-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5Z"
        fill="currentColor"
      />
    </svg>
  );
}



export function CheckIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function ExternalIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="external-icon"
    >
      <path d="M14 4h6v6M20 4 11 13M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

export function SunIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" />
    </svg>
  );
}

export function MoonIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.4 14.2A8.6 8.6 0 0 1 9.8 3.6a.7.7 0 0 0-.9-.9 10.2 10.2 0 1 0 12.4 12.4.7.7 0 0 0-.9-.9Z" fill="currentColor" />
    </svg>
  );
}

export function MenuIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="arrow-icon">
      <path d="M4 12h15M13.5 6 19.5 12l-6 6" />
    </svg>
  );
}
