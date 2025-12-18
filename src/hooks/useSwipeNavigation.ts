import { useCallback } from 'react';

interface UseSwipeNavigationProps {
  onNavigate: (path: string) => void;
}

export function useSwipeNavigation({ onNavigate }: UseSwipeNavigationProps) {
  const navigateWithSwipe = useCallback((path: string) => {
    const root = document.getElementById('root');
    if (root) {
      root.classList.add('animate-page-swipe');
      setTimeout(() => {
        onNavigate(path);
        root.classList.remove('animate-page-swipe');
      }, 500);
    } else {
      onNavigate(path);
    }
  }, [onNavigate]);

  return { navigateWithSwipe };
}
