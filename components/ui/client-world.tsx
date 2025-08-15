"use client";

import { useEffect, useState } from 'react';
import SimpleGlobe from './simple-globe';
import type { WorldProps } from './globe';

export default function ClientWorld(props: WorldProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full bg-black/20 flex items-center justify-center">
        <div className="text-white text-sm">Loading Globe...</div>
      </div>
    );
  }

  // Use the simple 2D canvas globe instead of the complex Three.js version
  return <SimpleGlobe {...props} />;
}
