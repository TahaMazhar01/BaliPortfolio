import { useRef, type CSSProperties, type PointerEvent } from 'react';
import styles from './StudioContactCTA.module.css';

export default function StudioContactCTA() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    letters.current.forEach((letter, index) => {
      letter?.style.setProperty('--width', String(index % 2 ? 1.12 - position * .24 : .88 + position * .24));
    });
  };
  const reset = () => letters.current.forEach(letter => letter?.style.removeProperty('--width'));
  return (
    <section className={`studio-contact-cta ${styles.section}`} aria-label="Let's work together">
      <button type="button" data-contact className={styles.button} aria-label="Contact Go Connectivo" onPointerMove={move} onPointerLeave={reset}>
        <span className={styles.pattern} aria-hidden="true" />
        <span className={styles.description}>Open for new projects. Ready to build together.</span>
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
