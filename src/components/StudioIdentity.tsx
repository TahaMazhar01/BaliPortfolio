import { useVisibleCycle } from './useVisibleCycle';
const roles = [
 {name:'Design',line:'Make it clear.',text:'Interfaces with a clear hierarchy, useful interactions and a recognisable voice.',skills:['User journeys','Visual systems','Prototypes']},
 {name:'Engineering',line:'Make it work.',text:'Reliable websites and applications built around the people who use them.',skills:['Web & mobile','Connected data','Quality checks']},
 {name:'Connection',line:'Make it together.',text:'Direct conversations, shared feedback and decisions you can understand.',skills:['Shared reviews','Clear ownership','Practical handover']}
];
export default function StudioIdentity(){
 const {ref,index,playing}=useVisibleCycle(3,3000);
 return <>
 <section ref={ref} id="studio" className={'identity-section distinct-section '+(playing?'is-playing':'')}>
  <div className="distinct-top"><span>01 / INSIDE THE STUDIO</span><span>THREE DISCIPLINES. ONE TEAM.</span></div>
  <div className="identity-intro"><h2>Different strengths.<br/><em>One shared standard.</em></h2><p>We bring creative thinking and practical engineering into the same conversation. You work with one connected team from the first question onwards.</p></div>
  <div className="identity-cards">{roles.map((role,i)=><article key={role.name} className={index===i?'is-current':''}><span className="identity-number">0{i+1}</span><div className={'identity-symbol identity-symbol-'+i} aria-hidden="true"><i/><i/><i/></div><h3>{role.name}</h3><strong>{role.line}</strong><p>{role.text}</p><footer>{role.skills.map(skill=><span key={skill}>{skill}</span>)}</footer></article>)}</div>
 </section>
 <section className="distinct-section studio-manifesto"><div className="manifesto-photo"><img src="/assets/studio-glass/launch.jpg" alt="People collaborating around a shared project" loading="lazy"/><span>BUILT THROUGH CONVERSATION ↗</span></div><div><span className="eyebrow">02 / WHAT WORKING WITH US FEELS LIKE</span><h2>Less distance.<br/><em>More understanding.</em></h2><p>Bring the context behind your idea. We ask questions, explain our choices and make room for your feedback.</p><ul><li><b>Direct communication</b><span>Talk through the work with the people building it.</span></li><li><b>Thoughtful decisions</b><span>Understand what we recommend and why it matters.</span></li><li><b>Shared ownership</b><span>Keep the direction, priorities and next steps visible.</span></li></ul><a className="distinct-button" href="/process">See how we work <span>↗</span></a></div></section>
 </>;
}
