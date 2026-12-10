import { useEffect, useRef, useState } from 'react';
import styles from './BaliProcess.module.css';

const projects = [
  { name: 'Sales Arena', kind: 'SOFTWARE / SALES GAMIFICATION', description: 'Validated sales become live leaderboards, team competitions and milestone celebrations. Rewards and CRM integration keep the whole sales floor connected.', image: '/assets/sales-arena/championship.jpg', href: '/project-sales-arena', label: 'Every sale deserves its moment.' },
  { name: 'The Safe Quote', kind: 'WEBSITE / CUSTOMER EXPERIENCE', description: 'An approachable insurance website, connected to a custom form builder and lead workspace.', image: '/assets/web-gallery/user-safequote-hero.jpg', href: '/project-safequote', label: 'A clearer first impression.' },
  { name: 'Schedio', kind: 'WEB APP / TEAM WORKSPACE', description: 'Calendars, client pipelines and team collaboration brought together in one connected workspace.', image: '/assets/web-gallery/user-schedio-pipeline.jpg', href: '/project-schedio', label: 'Make room for better work.' },
  { name: 'People Operations', kind: 'SOFTWARE / HR MANAGEMENT', description: 'A shared command centre for people, attendance and the everyday work of managing a team.', image: '/assets/hrms-command.jpg', href: '/project-hrms', label: 'Bring your people together.' },
  { name: 'BLA Checker', kind: 'SOFTWARE / DATA WORKFLOWS', description: 'A focused workspace for checking contact data and managing compliance workflows with clarity.', image: '/assets/web-gallery/user-bla-checker.jpg', href: '/project-blachecker', label: 'Turn complexity into clarity.' },
  { name: 'VoIP Portal', kind: 'WEB APP / CONNECTED OPERATIONS', description: 'A clear view of voice operations, accounts and performance in one connected dashboard.', image: '/assets/web-gallery/user-voip-dashboard.jpg', href: '/project-voip', label: 'Keep every conversation connected.' },
  { name: 'Quality Assurance', kind: 'WEB APP / QUALITY MONITORING', description: 'Employee evaluations, structured scorecards and team performance in one focused workspace.', image: '/assets/web-gallery/user-qa-dashboard.jpg', href: '/project-qa', label: 'Make quality part of every day.' },
  { name: 'LeadFlow CRM', kind: 'SOFTWARE / SALES OPERATIONS', description: 'Lead assignments, campaign routing and dialer sales tracking, connected for busy sales teams.', image: '/assets/web-gallery/user-leadflow-dashboard.jpg', href: '/project-leadflow', label: 'Keep your next opportunity in view.' },
  { name: 'Business CRM', kind: 'SOFTWARE / CAMPAIGN MANAGEMENT', description: 'Lead operations, campaign monitoring and filtered data exports in one clear command centre.', image: '/assets/crm/dashboard.webp', href: '/project-crm', label: 'Your operations, working together.' },
  { name: 'Railroad', kind: 'DESIGN DEMO / PRODUCTIVITY APP', description: 'An immersive product launch concept built around focus, clarity and a simple waitlist.', image: '/assets/web-gallery/user-railroad.jpg', href: '/assets/web-gallery/user-railroad.jpg', label: 'Give your next idea room to breathe.', demo: true },
  { name: 'Hydraoo', kind: 'DESIGN DEMO / FLEET SOFTWARE', description: 'A cinematic website direction for a maritime intelligence and fleet management platform.', image: '/assets/web-gallery/user-hydraoo.jpg', href: '/assets/web-gallery/user-hydraoo.jpg', label: 'Complex technology. A clear first impression.', demo: true },
  { name: 'BrandLyft', kind: 'DESIGN DEMO / CREATOR PLATFORM', description: 'A content-led landing page concept connecting brands, creators and video campaigns.', image: '/assets/web-gallery/user-brandlyft.jpg', href: '/assets/web-gallery/user-brandlyft.jpg', label: 'Put creative work in the spotlight.', demo: true },
  { name: 'Foods', kind: 'DESIGN DEMO / FOOD ORDERING', description: 'A food ordering interface concept with visual menus, product choices and a clear purchase journey.', image: '/assets/web-gallery/user-foods.jpg', href: '/assets/web-gallery/user-foods.jpg', label: 'Make the next choice feel effortless.', demo: true },
];
const animationAssets = {
  mobile: {
    movie: '/assets/bali-process-scrub.mp4',
    poster: '/assets/bali-process-poster.jpg',
    posterAlt: 'Bali presenting a mobile app',
    videoLabel: 'Scroll to see Bali present a mobile app and give a thumbs-up',
  },
  cube: {
    movie: '/assets/flow-cube/go-connectivo-cube-charcoal.webm',
    poster: '/assets/flow-cube/go-connectivo-cube-charcoal-poster.png',
    posterAlt: 'Go Connectivo robot presenting the studio logo',
    videoLabel: 'Scroll to turn the puzzle cube and reveal Go Connectivo',
  },
} as const;

type BaliProcessProps = {
  animation?: keyof typeof animationAssets;
};

export default function BaliProcess({ animation = 'mobile' }: BaliProcessProps) {
  const mediaAssets = animationAssets[animation];
  const movie = mediaAssets.movie;
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [staticMode, setStaticMode] = useState(false);
  const [failed, setFailed] = useState(false);
  const activeRef = useRef(0);
  useEffect(() => {
    const section = root.current, media = video.current;
    if (!section || !media) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, near = false, target = 0, displayed = 0, previous = 0;
    const previewImages = projects.map(project => { const image = new Image(); image.src = project.image; return image; });
    const paused = () => reduced.matches || document.body.classList.contains('motion-paused');
    // The decoded video position is the shared clock for cards and copy.
    // Never advance a reveal ahead of a pending video seek.
    const syncVisuals = (progress: number) => {
      const position = Math.max(0, Math.min(1, progress)) * projects.length;
      const index = Math.min(projects.length - 1, Math.floor(position));
      const phase = Math.min(1, position - index);
      section.style.setProperty('--chapter-time', `${phase * .9}s`);
      section.style.setProperty('--chapter-drift', `${-phase * 5}px`);
      if (index !== activeRef.current) { activeRef.current = index; setActive(index); }
    };
    const presented = () => {
      if (Number.isFinite(media.duration) && media.duration > 0) {
        section.dataset.scrub = 'true';
        syncVisuals(media.currentTime / Math.max(.001, media.duration - .045));
      }
    };
    const seek = () => {
      if (!near || document.hidden || paused() || media.readyState < 2 || media.seeking) return;
      if (Number.isFinite(media.duration) && Math.abs(media.currentTime - target) > 1 / 30) media.currentTime = target;
    };
    const update = (time: number) => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      near = bounds.bottom > -250 && bounds.top < innerHeight + 250;
      if (!near || document.hidden || paused()) { previous = 0; return; }
      if (!media.getAttribute('src')) { media.src = movie; media.load(); }
      const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, section.offsetHeight - innerHeight)));
      const elapsed = previous ? Math.min(64, time - previous) : 16;
      previous = time;
      displayed += (progress - displayed) * (1 - Math.exp(-elapsed / 95));
      if (Math.abs(progress - displayed) < .0005) displayed = progress;
      section.style.setProperty('--progress', String(displayed));
      section.dataset.reveal = String(displayed >= .8);
      if (media.error) syncVisuals(displayed);
      target = displayed * (Number.isFinite(media.duration) ? Math.max(0, media.duration - .045) : 0);
      seek();
      if (displayed !== progress) frame = requestAnimationFrame(update); else previous = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const syncMotion = () => { setStaticMode(paused()); schedule(); };
    const loaded = () => { setReady(true); presented(); schedule(); };
    const seeked = () => { presented(); seek(); };
    const error = () => { setFailed(true); setReady(false); };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) schedule(); else { cancelAnimationFrame(frame); frame = 0; previous = 0; }
    }, { rootMargin: '250px' });
    observer.observe(section);
    media.addEventListener('loadeddata', loaded);
    media.addEventListener('seeked', seeked);
    media.addEventListener('error', error);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);
    document.addEventListener('connectivo:motion', syncMotion);
    reduced.addEventListener('change', syncMotion);
    syncMotion();
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame); previewImages.forEach(image => { image.onload = null; });
      media.removeEventListener('loadeddata', loaded); media.removeEventListener('seeked', seeked); media.removeEventListener('error', error);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule); document.removeEventListener('connectivo:motion', syncMotion);
      reduced.removeEventListener('change', syncMotion);
    };
  }, [movie]);
  const project = projects[active];
  return <section ref={root} id="bali-process" data-static={staticMode} className={`${styles.root} ${animation === 'cube' ? styles.cube : ''}`} aria-label="Built with you — real projects in motion">
    <div className={styles.stage}>
      <header className={styles.header}><span>THE PROCESS / BUILT WITH YOU</span></header>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>CONNECTED THINKING. REAL PRODUCTS.</p>
          <article key={project.name} className={styles.details}>
            <span className={styles.kind}>{project.kind}</span>
            <h2>{project.name}<span>.</span></h2>
            <p>{project.description}</p>
            <a href={project.href}>{project.demo ? 'View demo design' : 'Explore the project'} <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <div className={styles.robot}>
          <img className={styles.poster} src={mediaAssets.poster} alt={mediaAssets.posterAlt} style={{ opacity: ready && !staticMode && !failed ? 0 : 1 }} />
          <video ref={video} muted playsInline preload="none" aria-label={mediaAssets.videoLabel} style={{ opacity: ready && !staticMode && !failed ? 1 : 0 }} />
        </div>
        <div className={styles.preview}>
          <div key={project.image} className={styles.glassPanel}><a className={styles.browser} href={project.href} aria-label={`Explore ${project.name}`}>
            <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{project.name}</span><span aria-hidden="true">↗</span></div>
            <img src={project.image} alt={`${project.name} ${project.demo ? 'design demo' : 'real interface'}`} width={1024} height={571} decoding="async" />
            <p>{project.label}<span aria-hidden="true">↗</span></p>
          </a>
          <span className={styles.caption}>{project.demo ? 'DESIGN DEMO / VISUAL EXPLORATION' : 'REAL PROJECT / REAL INTERFACE'}</span></div>
        </div>
      </div>

    </div>
  </section>;
}
