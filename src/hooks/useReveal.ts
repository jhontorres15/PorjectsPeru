import { useEffect } from 'react';

/**
 * Observa los elementos `.reveal` y aplica `.is-visible` de forma confiable.
 * Usa threshold: 0, MutationObserver y verificación de viewport para evitar
 * que secciones altas o elementos filtrados queden ocultos en opacity: 0.
 */
export function useScrollReveal() {
  useEffect(() => {
    const revealAllVisible = () => {
      const elements = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
      const vh = window.innerHeight || document.documentElement.clientHeight;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60) {
          el.classList.add('is-visible');
        }
      });
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 40px 0px',
      }
    );

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();
    revealAllVisible();

    const mutationObserver = new MutationObserver(() => {
      observeAll();
      revealAllVisible();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onScrollOrHash = () => revealAllVisible();
    window.addEventListener('scroll', onScrollOrHash, { passive: true });
    window.addEventListener('resize', onScrollOrHash, { passive: true });
    window.addEventListener('hashchange', onScrollOrHash);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScrollOrHash);
      window.removeEventListener('resize', onScrollOrHash);
      window.removeEventListener('hashchange', onScrollOrHash);
    };
  }, []);
}
