import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SmartImage({ src, alt, className = '' }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm bg-light-surface-container-high text-light-on-surface-variant p-gutter-lg text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-light-primary" aria-hidden="true">
          precision_manufacturing
        </span>
        <span className="font-label text-label-md text-light-on-surface-variant max-w-xs">
          {alt}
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
