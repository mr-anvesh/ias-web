"use client";

import React, { useMemo, useState, useEffect } from 'react';

interface BackgroundBlobsProps {
  count?: number;
  className?: string;
  seed?: number;
}

// Seeded random number generator for consistent SSR/client rendering
function seededRandom(seed: number) {
  let value = seed;
  return function() {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  }
}

export default function BackgroundBlobs({ count = 5, className = "", seed = 12345 }: BackgroundBlobsProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Generate random positions for the blobs using seeded random for consistency
  const blobs = useMemo(() => {
    const random = seededRandom(seed);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.floor(random() * 300) + 200, // Random size between 200-500px
      left: `${Math.floor(random() * 80) + 10}%`, // Random position 10-90%
      top: `${Math.floor(random() * 80) + 10}%`, // Random position 10-90%
      animationDuration: `${Math.floor(random() * 20) + 20}s`, // Random duration 20-40s
      animationDelay: `${Math.floor(random() * 10)}s`, // Random delay 0-10s
      opacity: random() * 0.15 + 0.05, // Random opacity between 0.05-0.2
    }));
  }, [count, seed]);

  if (!isMounted) {
    return null; // Prevent hydration mismatch by not rendering on server
  }

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none ${className}`}>
      {blobs.map((blob) => {
        const random = seededRandom(seed + blob.id);
        return (
          <div
            key={blob.id}
            className="absolute rounded-full blob-3d blob-glow blob-float"
            style={{
              width: blob.size,
              height: blob.size,
              left: blob.left,
              top: blob.top,
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              filter: 'blur(60px)',
              opacity: blob.opacity,
              '--duration': blob.animationDuration,
              '--delay': blob.animationDelay,
              '--glow-duration': `${Math.floor(random() * 5) + 5}s`,
              '--glow-delay': `${Math.floor(random() * 5)}s`,
              '--float-duration': `${Math.floor(random() * 10) + 15}s`,
              '--float-delay': `${Math.floor(random() * 5)}s`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}