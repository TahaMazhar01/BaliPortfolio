import { useEffect, useRef } from 'react';
import styles from './MotionStories.module.css';

function RevealWords({ text }: { text: string }) {
  return <span className={styles.words} aria-label={text}>{text.split(' ').map((word, index) => <span data-reveal-word aria-hidden="true" key={index}>{word}{' '}</span>)}</span>;
}

const stories = [
  { id: 'connected', label: 'IDEAS / SYSTEMS / INTELLIGENCE', heading: 'THE FUTURE.', accent: 'IS CONNECTED.', text: 'Your website, software and AI should work together. We connect the experience with the systems behind it, so your team can move forward with clarity.', link: '/expertise', cta: 'Explore the possibilities', description: 'Orange circuitry lights up a sculptural head as film ribbons and dashboard graphics move.' },
  { id: 'branding', label: 'IDENTITY / EXPERIENCE / DIRECTION', heading: 'MORE THAN A LOOK.', accent: 'A CLEAR IDENTITY.', text: 'Give your next idea a recognisable voice. We bring your story, visual identity and digital experience into one considered direction.', link: '/studio', cta: 'Meet your digital team', description: 'A person in a black suit adjusts an orange branding magazine while warm light moves across the studio.' },
];

export default function MotionStories() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const scenes = Array.from(section.querySelectorAll<HTMLElement>('[data-motion-scene]'));
    const videos = scenes.map(scene => scene.querySelector('video')!);
    const words = scenes.map(scene => Array.from(scene.querySelectorAll<HTMLElement>('[data-reveal-word]')));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let active = -1;
    const update = () => {
      frame = 0;
      let next = -1;
      scenes.forEach((scene, index) => {
        const rect = scene.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
        scene.style.setProperty('--travel', reduced.matches ? '0' : String(progress));
        const entrance = (innerHeight * .85 - rect.top) / (innerHeight * .85);
        words[index].forEach((word, wordIndex) => {
          const amount = reduced.matches ? 1 : Math.max(0, Math.min(1, (entrance - wordIndex * .025) / .55));
          const eased = 1 - Math.pow(1 - amount, 3);
          word.style.transform = `translate3d(${(1 - eased) * 130}px,0,0) skewX(${(1 - eased) * -12}deg)`;
          word.style.opacity = String(eased);
        });
        if (rect.top < innerHeight * .55 && rect.bottom > innerHeight * .55) next = index;
      });
      if (document.hidden || reduced.matches) next = -1;
      if (next !== active) {
        videos.forEach((video, index) => {
          if (index === next) {
            if (!video.getAttribute('src')) { video.src = video.dataset.src!; video.load(); }
            if (video.ended) video.currentTime = 0;
            void video.play().catch(() => {});
          } else video.pause();
        });
        active = next;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Fetch only when approaching; do not download both films on initial page load.
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting || reduced.matches) return;
      const video = entry.target.querySelector('video')!;
      if (!video.getAttribute('src')) { video.src = video.dataset.src!; video.load(); }
      observer.unobserve(entry.target);
    }), { rootMargin: '250px' });
    scenes.forEach(scene => observer.observe(scene));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); videos.forEach(video => video.pause());
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule); reduced.removeEventListener('change', schedule);
    };
  }, []);
  return <section ref={root} id="ideas-in-motion" className={styles.root} aria-label="Ideas in motion">
    {stories.map((story, index) => <div key={story.id} data-motion-scene className={styles.scene}>
      <div className={styles.stage}>
        <svg className={styles.curves} viewBox="0 0 1400 900" preserveAspectRatio="none" aria-hidden="true"><path d="M-200 650C200 150 450 950 850 420S1300 100 1600 300M-200 720C200 220 450 1020 850 490S1300 170 1600 370"/></svg>
        <div className={styles.ghost} aria-hidden="true">{index === 0 ? <>THE<br/>FUTURE</> : <>BRAND<br/>DIRECTION</>}</div>
        <h2 className={styles.title}>
          <span><RevealWords text={index === 0 ? 'THE FUTURE' : 'BRANDING'} /></span>
          <small><RevealWords text={index === 0 ? 'IS CONNECTED.' : 'WITH DIRECTION.'} /></small>
        </h2>
        <div className={styles.visual}>
          <video muted playsInline preload="none" data-src={'/assets/motion-stories/' + story.id + '.mp4'} poster={'/assets/motion-stories/' + story.id + '.jpg'} aria-label={story.description} />
        </div>
        <div className={styles.caption}>
          <p><RevealWords text={index === 0 ? 'Ideas, systems and intelligence. Working together.' : 'More than a look. A clear identity. Built with purpose.'} /></p>
          <a href={story.link} aria-label={story.cta}>GO CONNECTIVO <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>)}
  </section>;
}
