import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { desktopRouter } from './desktop-routes';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 1024);
  useEffect(() => {
    const handler = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return isDesktop;
}

export default function App() {
  const isDesktop = useIsDesktop();

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }} className="size-full">
      <RouterProvider router={isDesktop ? desktopRouter : router} />
    </div>
  );
}
