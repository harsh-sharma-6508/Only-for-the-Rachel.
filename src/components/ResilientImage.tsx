import React, { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'ELAVÉRA',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-variant to-surface-container text-center p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-headline-sm text-primary tracking-widest">
          ELAVÉRA
        </span>
        <span className="font-label text-label-sm uppercase text-secondary mt-1 tracking-wider">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block ${className}`}
    />
  );
};
