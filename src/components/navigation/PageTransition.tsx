'use client';

import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

type NavigationContextValue = {
  navigate: (href: string) => void;
};

type RouteNavigationEvent = CustomEvent<{ href: string }>;

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function usePageTransition() {
  const context = useContext(NavigationContext);
  if (!context) {
    return {
      navigate: (href: string) => {
        window.location.href = href;
      },
    };
  }
  return context;
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const navigate = useCallback((href: string) => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    router.push(href);
  }, [router]);

  const contextValue = useMemo(() => ({ navigate }), [navigate]);

  useEffect(() => {
    const handleRouteNavigation = (event: Event) => {
      const navigationEvent = event as RouteNavigationEvent;
      navigationEvent.preventDefault();
      navigate(navigationEvent.detail.href);
    };

    window.addEventListener('suntek-route-transition', handleRouteNavigation);
    return () => window.removeEventListener('suntek-route-transition', handleRouteNavigation);
  }, [navigate]);

  return (
    <NavigationContext.Provider value={contextValue}>
      {children}
    </NavigationContext.Provider>
  );
}
