import { useState } from 'react';

// Shows a styled placeholder if the remote image fails to load.
export default function ImageWithFallback({ src, alt, className = '', fallback = null }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (fallback) return fallback;
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
  );
}
