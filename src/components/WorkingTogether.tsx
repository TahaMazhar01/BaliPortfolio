import { useEffect, useRef } from 'react';
import { useVisibleCycle } from './useVisibleCycle';
import styles from './WorkingTogether.module.css';

const steps = [
  { title: 'Map the work.', label: '01 / PLAN', text: 'Define your users, priorities and milestones. Start with a plan we agree on together.', detail: 'Shared plan', image: 'studio-bali-map-v2.webp', alt: 'Full-body Bali beside a hand-drawn project map.' },
  { title: 'Shape the experience.', label: '02 / PREVIEW', text: 'Explore wireframes and a working prototype. Refine the experience with your feedback.', detail: 'Design preview', image: 'studio-bali-preview-v2.webp', alt: 'Bali with a laptop and robotic hand, surrounded by wireframe, prototype and feedback illustrations.' },
  { title: 'Move forward together.', label: '03 / DELIVER', text: 'Test the product, prepare for launch and hand over the knowledge your team needs.', detail: 'Ready to launch', image: 'studio-bali-deliver.webp', alt: 'Bali walking along an orange arrow supported by a robotic hand, with test, launch and handover illustrations.' },
];

export default function WorkingTogether() {
  const { ref, index, playing } = useVisibleCycle(3, 3600);
  const cardsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = cardsRef.current;
    if (!grid) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const slots = Array.from(grid.children) as HTMLElement[];
    const running = new Map<HTMLElement, Animation>();
    const revealed = new Set<HTMLElement>();
    const reset = () => {
      running.forEach(animation => animation.cancel());
      running.clear();
      slots.forEach(slot => { (slot.firstElementChild as HTMLElement).style.opacity = ''; });
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const slot = entry.target as HTMLElement;
        const card = slot.firstElementChild as HTMLElement;
        if (motion.matches) return;
        if (!entry.isIntersecting) {
          running.get(slot)?.cancel();
          running.delete(slot);
          revealed.delete(slot);
          card.style.opacity = '0';
          return;
        }
        if (entry.intersectionRatio < 0.18 || revealed.has(slot)) return;
        revealed.add(slot);
        const delay = innerWidth > 800 ? slots.indexOf(slot) * 650 : 0;
        const distance = Math.max(80, innerWidth - slot.getBoundingClientRect().left + 24);
        const animation = card.animate([
          { transform: `translate3d(${distance}px,0,0)`, opacity: 0 },
          { transform: 'translate3d(0,0,0)', opacity: 1 },
        ], { duration: 750, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
        running.set(slot, animation);
        animation.onfinish = () => {
          card.style.opacity = '';
          animation.cancel();
          running.delete(slot);
        };
      });
    }, { threshold: [0, 0.18] });
    if (!motion.matches) slots.forEach(slot => {
      (slot.firstElementChild as HTMLElement).style.opacity = '0';
    });
    slots.forEach(slot => observer.observe(slot));
    const onMotion = () => { reset(); revealed.clear(); };
    const onFocus = () => { reset(); slots.forEach(slot => revealed.add(slot)); };
    motion.addEventListener('change', onMotion);
    grid.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect(); reset();
      motion.removeEventListener('change', onMotion);
      grid.removeEventListener('focusin', onFocus);
    };
  }, []);
  return <section ref={ref} className={`${styles.section} together-motion${playing ? ' is-playing' : ''}`} id="working-together" aria-labelledby="together-title">
    <div className="together-heading"><div><span className="eyebrow">WORKING TOGETHER / FROM PLAN TO PRODUCT</span><h2 id="together-title">CLEAR STEPS.<br/><em>SHARED PROGRESS.</em></h2></div><p>Plan with clarity. Preview with confidence. Launch with support. One connected team from your first brief to the final handover.</p></div>
    <div ref={cardsRef} className={`together-stages ${styles.grid}`}>{steps.map((step, i) => <div key={step.label} className={styles.slot}><article className={`together-stage ${styles.card} ${index === i ? styles.current : ''}`}>
      <div className={styles.visual}>
        <img className={styles.image} src={`/assets/${step.image}`} width={1086} height={1448} alt={step.alt} loading="lazy" decoding="async" />
        <span className={styles.number}>{step.label}</span>
      </div>
      <div className={styles.content}>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <div className={styles.footer}><span className={styles.meta}><span aria-hidden="true">✓</span>{step.detail}</span><a href="/process#process" aria-label={`Explore the process: ${step.title}`}>Explore <span aria-hidden="true">↗</span></a></div>
      </div>
    </article></div>)}</div>
    <div className="together-bottom"><span>ONE TEAM. EVERY STEP CONNECTED.</span><button type="button" data-contact>START A CONVERSATION <span aria-hidden="true">↗</span></button></div>
  </section>;
}

