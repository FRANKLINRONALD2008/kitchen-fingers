import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface AppContextType {
  isOpen: boolean;
  currentGreeting: string;
  showCookieConsent: boolean;
  acceptCookies: () => void;
  scrollProgress: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function isRestaurantOpen(): boolean {
  const now = new Date();
  const hour = now.getHours();
  return hour >= 10 && hour < 22; // 10AM - 10PM
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [isOpen] = useState(isRestaurantOpen);
  const [currentGreeting] = useState(getGreeting);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showCookieConsent, setShowCookieConsent] = useState(() => {
    return !localStorage.getItem('kf_cookies_accepted');
  });

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('kf_cookies_accepted', 'true');
    setShowCookieConsent(false);
  };

  return (
    <AppContext.Provider
      value={{
        isOpen,
        currentGreeting,
        showCookieConsent,
        acceptCookies,
        scrollProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
