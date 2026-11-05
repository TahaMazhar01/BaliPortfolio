import { useEffect, useRef } from 'react';
import styles from './BaliProcess.module.css';

const steps = [
  { title: 'A clear plan.', text: 'We turn your idea into a focused brief: who it serves, what it needs to do, and what we build first.', tags: 'Discovery / Scope / Priorities' },
  { title: 'See it. Try it.', text: 'Explore the screens, test the interactions and review working features. Your feedback shapes each iteration.', tags: 'Design / Development / Testing' },
  { title: 'Ready for real life.', text: 'We check the details, prepare your team and launch with a clear handover. You know how your product works and what comes next.', tags: 'Launch / Handover / Support' },
];

export default function BaliProcess() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const section = root.current;
    const media = video.current;
    if (!section || !media) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-process-step]'));
    let frame = 0, target = 0, near = false;
    const seek = () => {
      if (!media.seeking && Number.isFinite(media.duration) && Math.abs(media.currentTime - target) > 0.045) media.currentTime = target;
    };
    const update = () => {
      frame = 0;
      if (!near || document.hidden) return;
      const bounds = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, section.offsetHeight - innerHeight)));
      section.style.setProperty('--progress', String(progress));
      if (reduced.matches) return;
      cards.forEach((card, i) => {
        const distance = progress * 2 - i;
        card.style.transform = `translateY(${-distance * 115}%)`;
        card.style.opacity = String(Math.max(0, 1 - Math.abs(distance) * 1.6));
        card.style.visibility = Math.abs(distance) < 0.95 ? 'visible' : 'hidden';
      });
      target = progress * Math.max(0, (media.duration || 0) - 0.05);
      seek();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near && !media.getAttribute('src')) { media.src = '/assets/bali-process.mp4'; media.load(); }
      schedule();
    }, { rootMargin: '400px' });
    observer.observe(section);
    media.addEventListener('loadedmetadata', schedule);
    media.addEventListener('seeked', seek);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      media.removeEventListener('loadedmetadata', schedule); media.removeEventListener('seeked', seek);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule); reduced.removeEventListener('change', schedule);
    };
  }, []);
  return <section ref={root} id="bali-process" className={styles.root} aria-labelledby="bali-process-title">
    <div className={styles.stage}>
      <header className={styles.header}><span>THE PROCESS / BUILT WITH YOU</span><a href="/process">Explore our process ↗</a></header>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="bali-process-title">YOUR IDEA.<br/><em>IN MOTION.</em></h2>
          <div className={styles.steps}>{steps.map((step, i) => <article key={step.title} data-process-step className={styles.step}>
            <span className={styles.number}>0{i + 1}<small> / 03</small></span>
            <h3>{step.title}</h3><p>{step.text}</p><span className={styles.tags}>{step.tags}</span>
          </article>)}</div>
          <div className={styles.progress} aria-hidden="true"><i/></div>
        </div>
        <div className={styles.visual}><video ref={video} muted playsInline preload="none" poster="/assets/bali-process-poster.jpg" aria-label="Bali presents a mobile app, checks its results and gives a thumbs-up"/><span>BALI / YOUR DIGITAL BUILD PARTNER</span></div>
      </div>
    </div>
  </section>;
}
