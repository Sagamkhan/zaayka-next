'use client';

import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export interface FoodImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  fallbackClassName?: string;
  roundedClassName?: string;
}

export default function FoodImage({
  src,
  alt,
  width = 240,
  height = 240,
  priority = false,
  className = '',
  fallbackClassName = '',
  roundedClassName = 'rounded-full',
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-saffron-soft via-amber-100 to-maroon/15 text-maroon ${roundedClassName} ${fallbackClassName}`}
      >
        <UtensilsCrossed className="h-6 w-6 text-saffron" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onError={() => setHasError(true)}
      className={`${roundedClassName} ${className}`}
    />
  );
}
