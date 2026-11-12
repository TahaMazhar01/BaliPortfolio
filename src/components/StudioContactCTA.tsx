import { useRef, type CSSProperties, type PointerEvent } from 'react';
import styles from './StudioContactCTA.module.css';

export default function StudioContactCTA() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    letters.current.forEach((letter, index) => {
      letter?.style.setProperty('--width', String(index % 2 ? 1.08 - position * .16 : .92 + position * .16));
    });
  };
  const reset = () => letters.current.forEach(letter => letter?.style.removeProperty('--width'));
  return (
    <section className={`studio-contact-cta ${styles.section}`} aria-label="Let's work together">
      <button type="button" data-contact className={styles.button} aria-label="Contact Go Connectivo" onPointerMove={move} onPointerLeave={reset}>
        <span className={styles.pattern} aria-hidden="true" />
        <span className={styles.phone} aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M19 11 12 15c-6 4 0 19 10 29s25 16 29 10l4-7-13-10-6 6c-7-3-12-8-15-15l7-5Z" fill="currentColor"/><path d="M39 11c8 1 14 7 15 15M38 19c4 1 7 4 8 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg><span>LET’S TALK ↗</span></span><span className={styles.description}>Open for new projects. Ready to build together.</span>
        <span className={styles.title} aria-hidden="true">
          {'CONTACT GO'.split('').map((letter, index) => letter === ' ' ? <span key={index} className={styles.space} /> : (
            <span className={styles.slot} key={index} style={{ '--i': index } as CSSProperties}>
              <span className={styles.letter} ref={el => { letters.current[index] = el; }}>
                <span className={styles.reel}><span>{letter}</span><span>{letter}</span></span>
              </span>
            </span>
          ))}
        </span>
      </button>
    </section>
  );
}
