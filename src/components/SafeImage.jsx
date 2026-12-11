import { useState } from 'react';

// Remote photo with a styled fallback: if the URL ever dies, the image
// hides and a warm gradient with the dish initial shows instead.
export default function SafeImage({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  const initial = (alt || 'A').trim().charAt(0);
  return (
    <span className={`safe-image ${className}`} aria-hidden={failed || undefined}>
      <span className="safe-image-fallback" aria-hidden="true">
        {initial}
      </span>
      {!failed && src && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
