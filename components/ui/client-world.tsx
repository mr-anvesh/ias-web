"use client";

import { useEffect, useState } from 'react';
// import { World as OriginalWorld } from './globe';
import type { WorldProps } from './globe';

export default function ClientWorld(props: WorldProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="w-full h-full bg-black/20" />; // Placeholder during SSR
  }

  // Temporarily return a placeholder to test if Globe is causing the issue
  return (
    <div className="w-full h-full bg-black/20 flex items-center justify-center">
      <div className="text-white text-sm">Globe Component Placeholder</div>
    </div>
  );
  
  // return <OriginalWorld {...props} />;
}
