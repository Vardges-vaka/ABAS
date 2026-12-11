import { useState } from 'react';
import { LogoMark } from './icons.jsx';
import { links } from '../i18n.js';

// The restaurant group logo, shown in a rounded cream chip so its own
// background looks intentional in both themes. Falls back to the drawn
// house mark if the remote image ever fails.
export default function BrandLogo({ size = 46 }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <LogoMark size={size} />;
  }

  return (
    <span className="brand-logo-chip" style={{ width: size, height: size }}>
      <img
        src={links.logo}
        alt="Al Bait Al Soory logo"
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
