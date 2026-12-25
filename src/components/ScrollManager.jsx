
import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const STORAGE_PREFIX = 'newsgrid-scroll-';

export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const key = `${STORAGE_PREFIX}${location.key}`;

    const savePosition = () => {
      try {
        sessionStorage.setItem(key, String(window.scrollY));
      } catch {
        // Continue normally if browser storage is unavailable.
      }
    };

    window.addEventListener('scroll', savePosition, { passive: true });
    window.addEventListener('pagehide', savePosition);

    if (navigationType === 'POP') {
      let savedPosition = 0;

      try {
        savedPosition = Number(sessionStorage.getItem(key) || 0);
      } catch {
        savedPosition = 0;
      }

      let attempts = 0;
      let frame;

      const restore = () => {
        attempts += 1;

        const pageCanRestore =
          document.documentElement.scrollHeight >=
          savedPosition + window.innerHeight;

        if (pageCanRestore || attempts >= 30) {
          window.scrollTo(0, savedPosition);
          return;
        }

        frame = window.requestAnimationFrame(restore);
      };

      frame = window.requestAnimationFrame(restore);

      return () => {
        window.cancelAnimationFrame(frame);
        savePosition();
        window.removeEventListener('scroll', savePosition);
        window.removeEventListener('pagehide', savePosition);
      };
    }

    if (navigationType === 'PUSH') {
      window.scrollTo(0, 0);
    }

    return () => {
      savePosition();
      window.removeEventListener('scroll', savePosition);
      window.removeEventListener('pagehide', savePosition);
    };
  }, [location.key, navigationType]);

  return null;
}
