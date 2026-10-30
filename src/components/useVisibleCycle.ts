import { useEffect, useRef, useState } from 'react';

/** Run decorative sequences only while their section can actually be seen. */
export function useVisibleCycle(count: number, delay = 3000) {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      const enabled = visible && !document.hidden && !motion.matches && !section.closest('[inert]');
      setPlaying(enabled);
      if (enabled) timer = setInterval(() => {
        if (!section.closest('[inert]') && !document.hidden) setIndex(value => (value + 1) % count);
      }, delay);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.15 });
    observer.observe(section);
    section.addEventListener('connectivo:coverage', sync);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      clearInterval(timer); observer.disconnect();
      section.removeEventListener('connectivo:coverage', sync);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, [count, delay]);
  return { ref, index, playing };
}
