import { useVisibleCycle } from './useVisibleCycle';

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
    <div className="together-stages">{steps.map((step, i) => <article key={step.label} className={`together-stage${index === i ? ' is-current' : ''}`}><div className="stage-top"><span>{step.label}</span><span className="stage-dot"/></div><div className="stage-illustration" aria-hidden="true"><StageIcon stage={i}/></div><h3>{step.title}</h3><p>{step.text}</p><footer>{step.detail}</footer></article>)}</div>
    <div className="together-bottom"><span>ONE TEAM. EVERY STEP CONNECTED.</span><button type="button" data-contact>START A CONVERSATION <span aria-hidden="true">↗</span></button></div>
  </section>;
}
