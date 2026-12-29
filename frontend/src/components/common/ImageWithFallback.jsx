import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

export default function ImageWithFallback({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8F0E8] text-[#2E7D32] ${className}`}
      >
        <Sprout className="w-8 h-8 opacity-60 mb-1" />
        <span className="text-[11px] font-medium opacity-75 px-2 text-center line-clamp-1">
          {alt || 'GAU Marketplace'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
