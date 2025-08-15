"use client";

import dynamic from 'next/dynamic';

const HomePage = dynamic(() => import('./home-content'), { 
  loading: () => <div className="min-h-screen bg-black"></div>
});

export default function HomePageWrapper() {
  return <HomePage />;
}
