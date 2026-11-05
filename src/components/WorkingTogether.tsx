import { useVisibleCycle } from './useVisibleCycle';
import styles from './WorkingTogether.module.css';

const steps = [
  { title: 'Map the work.', label: '01 / PLAN', text: 'Turn your brief into clear tasks, priorities and milestones.', detail: 'A shared plan. A clear starting point.' },
  { title: 'See it take shape.', label: '02 / PREVIEW', text: 'Review the interface and its interactions before development.', detail: 'Explore the screens. Refine the experience.' },
  { title: 'Move forward together.', label: '03 / DELIVER', text: 'Review each milestone, agree the next step and prepare for launch.', detail: 'Shared feedback. Confident decisions.' },
];
function StageIcon({ stage }: { stage: number }) {
  if (stage === 0) return <div className="motion-plan"><span/><span/><span/><i/><i/><i/></div>;
  if (stage === 1) return <div className="motion-preview"><header><i/><i/><i/></header><div><span/><span/><span/><span/></div><b/></div>;
  return <svg className="motion-deliver" viewBox="0 0 120 120"><circle className="ring-track" cx="60" cy="60" r="44"/><circle className="ring-progress" cx="60" cy="60" r="44"/><path d="m40 60 14 14 27-29"/></svg>;
}
export default function WorkingTogether() {
  const { ref, index, playing } = useVisibleCycle(3, 3600);
  return <section ref={ref} className={`together-motion${playing ? ' is-playing' : ''}`} id="working-together" aria-labelledby="together-title">
    <div className="together-heading"><div><span className="eyebrow">WORKING TOGETHER / FROM PLAN TO PRODUCT</span><h2 id="together-title">CLEAR STEPS.<br/><em>SHARED PROGRESS.</em></h2></div><p>Know what comes next. From the first plan to the final handover, we make the work visible and the decisions together.</p></div>
    <div className="together-stages wave-stages">{steps.map((step, i) => i < 2 ? <article key={step.label} className={`together-stage ${styles.card} ${index === i ? 'is-current' : ''}`}>
      <img className={styles.image} src={i === 0 ? "/assets/studio-bali-map-v2.webp" : "/assets/studio-bali-preview.webp"} width={1086} height={1448} alt={i === 0 ? "Full-body Bali with an illustrated project map." : "Bali with a laptop suspended from a robotic hand, illustrating shaping the experience."} loading="lazy" decoding="async" />
      <span className={styles.number}>{step.label}</span>
      <div className={styles.content}>
        <h3>{step.title} <span className={styles.verified} aria-hidden="true">✓</span></h3>
        <p>{step.text}</p>
        <div className={styles.footer}><span className={styles.meta}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/></svg> {i === 0 ? "Shared plan" : "Design preview"}</span><a href="/process#process">Explore <span aria-hidden="true">↗</span></a></div>
      </div>
    </article> : <article key={step.label} className={`together-stage wave-stage${index === i ? ' is-current' : ''}`}>
      <div className="wave-header"><span className="wave-number">0{i + 1}</span><h3>{step.title}</h3><span className="wave-caption">{['PLAN THE DIRECTION', 'PREVIEW THE EXPERIENCE', 'DELIVER THE PRODUCT'][i]}</span>
        <svg className="wave-divider" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path className="wave-echo" d="M0 10C130 120 240 -35 400 30V80H0Z"/><path className="wave-line" d="M0 20C130 105 250 -15 400 35"/><path fill="white" d="M0 65C95 -35 285 125 400 48V80H0Z"/></svg>
      </div>
      <div className="wave-body"><div className="stage-illustration" aria-hidden="true"><StageIcon stage={i}/></div><p>{step.text}</p><footer><span aria-hidden="true">✓</span>{step.detail}</footer><a href="/process#process">Explore the process <span aria-hidden="true">↗</span></a></div>
    </article>)}</div>
    <div className="together-bottom"><span>ONE TEAM. EVERY STEP CONNECTED.</span><button type="button" data-contact>START A CONVERSATION <span aria-hidden="true">↗</span></button></div>
  </section>;
}


