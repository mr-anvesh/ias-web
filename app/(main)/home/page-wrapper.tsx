import dynamic from 'next/dynamic';

const HomePage = dynamic(() => import('./home-content'), { ssr: false });

export default function HomePageWrapper() {
  return <HomePage />;
}
