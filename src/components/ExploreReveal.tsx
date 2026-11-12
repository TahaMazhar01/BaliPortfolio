import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./ExploreReveal.module.css";

type Props = { title: string; number: string; children: ReactNode };

export default function ExploreReveal({ title, number, children }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const revealTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    const card = root.current;
    if (!card || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(revealTimer.current);
      if (!entry.isIntersecting) { setOpen(false); return; }
      const delay = window.innerWidth > 900 ? (Number(number) - 1) * 300 : 0;
      revealTimer.current = setTimeout(() => setOpen(true), delay);
    }, { threshold: 0.25 });
    observer.observe(card);
    return () => { observer.disconnect(); clearTimeout(revealTimer.current); };
  }, [number]);
  return (
    <div ref={root} className={styles.root} data-open={open} data-step={number}>
      <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={id} aria-label={(open ? "Hide " : "Show ") + title} onClick={() => { clearTimeout(revealTimer.current); setOpen(current => !current); }}>
        <span className={styles.count}>{number}<small> / 04</small></span><span className={styles.rule} aria-hidden="true" /><span className={styles.plus} aria-hidden="true">{open ? "↗" : "↓"}</span>
      </button>
      <div className={styles.panel} id={id} role="region" aria-label={title} aria-hidden={!open} inert={!open}>
        {children}
      </div>
    </div>
  );
}
