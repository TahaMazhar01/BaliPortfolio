import { useEffect, useRef } from 'react';
import styles from './BaliProcess.module.css';

const steps = [
  { heading: 'YOUR IDEA.', accent: 'IN MOTION.', title: 'A clear plan.', text: 'We turn your idea into a focused brief: who it serves, what it needs to do, and what we build first.', tags: 'Discovery / Scope / Priorities' },
  { heading: 'YOUR PRODUCT.', accent: 'TAKING SHAPE.', title: 'See it. Try it.', text: 'Explore the screens, test the interactions and review working features. Your feedback shapes each iteration.', tags: 'Design / Development / Testing' },
  { heading: 'BUILT TO WORK.', accent: 'READY TO LAUNCH.', title: 'Ready for real life.', text: 'We check the details, prepare your team and launch with a clear handover. You know how your product works and what comes next.', tags: 'Launch / Handover / Support' },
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
    let displayed = 0, previousTime = 0, initialized = false;
    const seek = () => {
      if (!near || document.hidden || reduced.matches || media.readyState < 2) return;
      if (!media.seeking && Number.isFinite(media.duration) && Math.abs(media.currentTime - target) > 1 / 48) media.currentTime = target;
    };
    const update = (time: number) => {
      frame = 0;
      if (!near || document.hidden || reduced.matches) { previousTime = 0; return; }
      const bounds = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, section.offsetHeight - innerHeight)));
      // Ease wheel/touch increments on one shared timeline for both text and film.
      const elapsed = previousTime ? Math.min(64, time - previousTime) : 16;
      previousTime = time;
      if (!initialized) { displayed = progress; initialized = true; }
      displayed += (progress - displayed) * (1 - Math.exp(-elapsed / 85));
      if (Math.abs(progress - displayed) < 0.0001) displayed = progress;
      section.style.setProperty('--progress', String(displayed));
      cards.forEach((card, i) => {
        const distance = displayed * 2 - i;
        card.style.transform = 'translate3d(0,' + (-distance * 105) + '%,0)';
        card.style.opacity = String(Math.max(0, 1 - Math.abs(distance) * 1.35));
        card.style.visibility = Math.abs(distance) < 0.95 ? 'visible' : 'hidden';
      });
      target = displayed * Math.max(0, (media.duration || 0) - 0.05);
      seek();
      // Stop rendering once settled; no permanent animation loop offscreen.
      if (displayed !== progress) frame = requestAnimationFrame(update);
      else previousTime = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (!near) { cancelAnimationFrame(frame); frame = 0; previousTime = 0; return; }
      if (!media.getAttribute('src') && !reduced.matches) {
        media.preload = 'auto';
        media.src = '/assets/bali-process-scrub.mp4';
        media.load();
      }
      schedule();
    }, { rootMargin: '800px' });
    observer.observe(section);
    media.addEventListener('loadedmetadata', schedule);
    media.addEventListener('seeked', seek);
    media.addEventListener('loadeddata', schedule);
    media.addEventListener('canplay', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      media.removeEventListener('loadedmetadata', schedule); media.removeEventListener('seeked', seek);
      media.removeEventListener('loadeddata', schedule); media.removeEventListener('canplay', schedule);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule); reduced.removeEventListener('change', schedule);
    };
  }, []);
  return <section ref={root} id="bali-process" className={styles.root} aria-label="From your idea to launch">
    <div className={styles.stage}>
      <header className={styles.header}><span>THE PROCESS / BUILT WITH YOU</span><a href="/process">Explore our process ↗</a></header>
      <div className={styles.layout}>
        <div className={styles.copy}>

          <div className={styles.steps}>{steps.map((step, i) => <article key={step.title} data-process-step className={styles.step}>
            <h2>{step.heading}<br/><em>{step.accent}</em></h2>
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
