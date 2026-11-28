import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface PortfolioImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const PortfolioImage: React.FC<PortfolioImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B192C] via-[#13294B] to-[#3A317A] text-white"
      >
        <Layers className="w-8 h-8 text-[#C8BFF8] mb-3 opacity-85" />
        <p className="text-sm font-medium text-[#E8E4FA] max-w-[22ch] leading-snug">
          {fallbackTitle || alt}
        </p>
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
};
