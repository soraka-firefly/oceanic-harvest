import { useState } from 'react';
import { Waves } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-ocean-navy via-on-ice-tint to-ocean-bright/30 text-on-ocean-navy p-6 text-center ${className}`}
      >
        <Waves className="w-10 h-10 text-light-inverse-primary mb-2" aria-hidden="true" />
        <span className="font-headline text-title-md text-on-ocean-navy">
          {fallbackLabel || alt}
        </span>
        <span className="font-label text-label-sm text-ice-tint mt-1">
          Oceanic Harvest Global · DL 486
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
