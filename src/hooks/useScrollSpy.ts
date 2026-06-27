import { useState, useEffect } from 'react';

export default function useScrollSpy(sectionIds: string[], offset = 120): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0]);

  useEffect(() => {
    const firstEl = document.getElementById(sectionIds[0]);
    if (!firstEl) { setActiveId(null); return; }

    const handleScroll = () => {
      const scrollPos = window.scrollY + offset;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sectionIds[i]);
          return;
        }
      }
      setActiveId(sectionIds[0]);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
