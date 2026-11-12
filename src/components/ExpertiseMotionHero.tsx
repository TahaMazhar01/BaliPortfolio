import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import SectionProjectButton from './SectionProjectButton';
import styles from './ExpertiseMotionHero.module.css';

const items = [
  { label: 'Web experiences', href: '#website-themes', text: 'WEB / WOW', kind: 'web' },
  { label: 'Design and development', href: '#ui-styles', text: 'DESIGN + CODE', kind: 'code' },
  { label: 'The Safe Quote website', href: '/project-safequote', image: '/assets/web-gallery/user-safequote-hero.jpg' },
  { label: 'AI and automation', href: '#ai-solutions', text: 'SMARTER TOGETHER', kind: 'spark' },
  { label: 'Schedio web application', href: '/project-schedio', image: '/assets/web-gallery/user-schedio-pipeline.jpg' },
  { label: 'Connected software', href: '#ui-styles', text: 'MAKE IT WORK', kind: 'gear' },
  { label: 'Go Connectivo studio', href: '/studio', text: 'GO!', kind: 'go' },
  { label: 'People Operations software', href: '/project-hrms', image: '/assets/hrms-command.jpg' },
  { label: 'Mobile applications', href: '#ui-styles', text: 'APP MODE', kind: 'phone' },
  { label: 'Our development toolkit', href: '#toolkit', text: 'BUILT TO CONNECT', kind: 'globe' },
];

function Mark({ kind }: { kind?: string }) {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'phone' ? <><rect x="17" y="5" width="30" height="54" rx="7"/><path d="M27 12h10M28 51h8M25 28l6 6 10-13"/></> :
     kind === 'spark' ? <path d="m32 3 7 20 20-9-12 19 14 13-22-3-7 18-7-20-20 9 12-19L3 18l22 3Z"/> :
     kind === 'code' ? <><path d="m21 19-14 13 14 13m22-26 14 13-14 13M37 12 27 52"/></> :
     kind === 'web' ? <><rect x="5" y="10" width="54" height="44" rx="6"/><path d="M5 23h54M13 17h1m7 0h1M15 34h34M15 43h20"/></> :
     kind === 'gear' ? <><circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="7"/><path d="M32 5v9m0 36v9M5 32h9m36 0h9M13 13l7 7m24 24 7 7m0-38-7 7M20 44l-7 7"/></> :
     kind === 'go' ? <path d="M48 15a24 24 0 1 0 8 25M43 23a14 14 0 1 0 3 17M53 9l4 13-13-2"/> :
     <><circle cx="32" cy="32" r="25"/><ellipse cx="32" cy="32" rx="12" ry="25"/><path d="M7 32h50M12 18h40M12 46h40"/></>}
  </svg>;
}

export default function ExpertiseMotionHero() {
  const root = useRef<HTMLElement>(null);
  const satellites = useRef<(HTMLAnchorElement | null)[]>([]);
  const chars = useRef<(HTMLSpanElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const pauseRef = useRef(false);
  useEffect(() => { pauseRef.current = paused; }, [paused]);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, frame = 0, previous = 0, angle = 0;
    let width = element.clientWidth, height = element.clientHeight;
    const draw = () => satellites.current.forEach((node, index) => {
      if (!node) return;
      const phase = angle + index * Math.PI * 2 / items.length - Math.PI / 2;
      const size = width <= 700 ? 62 : Math.min(150, Math.max(90, width * .098));
      // A rounded rectangular orbit keeps the larger stickers outside the text.
      const radiusX = width / 2 - (width <= 700 ? size * .5 + 4 : size * .68 + 10);
      const radiusY = height / 2 - size * .68 - 70;
      const cos = Math.cos(phase), sin = Math.sin(phase);
      const curve = width <= 700 ? .25 : .65;
      const x = Math.sign(cos) * Math.pow(Math.abs(cos), curve) * radiusX;
      const y = Math.sign(sin) * Math.pow(Math.abs(sin), curve) * radiusY;
      // Upper arc recedes behind the copy; lower arc comes toward the viewer.
      const depth = sin * (width <= 700 ? 35 : 135);
      node.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) perspective(900px) translateZ(${depth}px) rotateX(${-sin * 12}deg) rotateY(${-cos * 16}deg) rotateZ(${Math.sin(phase * 2) * 7}deg)`;
      node.style.zIndex = sin >= 0 ? '3' : '1';
      node.style.opacity = String(.86 + sin * .14);
      node.style.setProperty('--depth-shadow', `${8 + (sin + 1) * 7}px`);
    });
    const tick = (now: number) => {
      if (previous && !pauseRef.current) angle += Math.min(now - previous, 40) * Math.PI * 2 / 60000;
      previous = now; draw(); frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame); previous = 0;
      if (visible && !media.matches && !document.hidden && !document.body.classList.contains('motion-paused')) frame = requestAnimationFrame(tick);
      else draw();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setReady(true);
      update();
    });
    const resize = new ResizeObserver(() => { width = element.clientWidth; height = element.clientHeight; draw(); });
    observer.observe(element); resize.observe(element); draw();
    media.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    document.addEventListener('connectivo:motion', update);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); media.removeEventListener('change', update); document.removeEventListener('visibilitychange', update); document.removeEventListener('connectivo:motion', update); };
  }, []);
  const reset = () => chars.current.forEach(char => char?.style.removeProperty('--near'));
  const move = (event: PointerEvent<HTMLHeadingElement>) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('motion-paused')) return;
    const box = event.currentTarget.getBoundingClientRect();
    chars.current.forEach(char => {
      if (!char) return;
      const rect = char.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2);
      char.style.setProperty('--near', String(Math.max(0, 1 - distance / Math.min(360, box.width * .44))));
    });
  };
  return <section ref={root} className={`expertise-motion-hero ${styles.hero}`} data-ready={ready} aria-labelledby="expertise-hero-title">
    <div className={styles.top}><span>02 / OUR EXPERTISE</span><SectionProjectButton /></div>
    <div className={styles.orbit} aria-label="Explore our capabilities">{items.map((item, index) =>
      <a key={item.label} ref={el => { satellites.current[index] = el; }} className={styles.satellite} href={item.href} aria-label={item.label} style={{ '--tone': index % 4 } as CSSProperties}>
        <span className={`${styles.sticker} ${item.image ? styles.photo : styles['tone' + index % 4]}`}>
          {item.image ? <img src={item.image} alt="" width="160" height="130" /> : <><Mark kind={item.kind}/><strong>{item.text}</strong></>}
        </span><span className={styles.tooltip}>{item.label} ↗</span>
      </a>
    )}</div>
    <div className={styles.content}>
      <p className={styles.eyebrow}>Design. Code. A little possibility.</p>
      <h1 id="expertise-hero-title" className={styles.title} aria-label="Build connected." onPointerMove={move} onPointerLeave={reset}>
        {['BUILD', 'CONNECTED.'].map((word, group) => <span key={word} className={group ? styles.serif : styles.sans} aria-hidden="true">{word.split('').map((letter, index) =>
          <span key={index} ref={el => { chars.current[group * 5 + index] = el; }} className={styles.char} style={{ '--i': group * 5 + index } as CSSProperties}>{letter}</span>
        )}</span>)}
      </h1>
      <p className={styles.description}>Websites, apps and intelligent software.<br/>One team to turn your next idea into something that works.</p>
    </div>
    <div className={styles.bottom}><a href="#toolkit">EXPLORE OUR EXPERTISE ↓</a><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'RESUME MOTION ▶' : 'PAUSE MOTION Ⅱ'}</button></div>
  </section>;
}
