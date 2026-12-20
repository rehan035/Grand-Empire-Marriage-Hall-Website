import { useState } from 'react';
import { UtensilsCrossed, ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSublabel?: string;
  fallbackKind?: 'venue' | 'food';
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  fallbackSublabel,
  fallbackKind = 'venue',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const Icon = fallbackKind === 'food' ? UtensilsCrossed : ImageIcon;
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center bg-gradient-to-br from-surface-variant via-surface-container to-surface-container-high text-on-surface-variant"
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-full bg-surface-container-lowest/80 border border-outline-variant flex items-center justify-center text-primary">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <p className="font-headline text-xl font-semibold text-on-surface leading-tight">
            {fallbackLabel}
          </p>
        )}
        {fallbackSublabel && (
          <p className="text-xs text-on-surface-variant tracking-wide">
            {fallbackSublabel}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
