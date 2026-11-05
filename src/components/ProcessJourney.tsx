import { useState } from 'react';
import { useVisibleCycle } from './useVisibleCycle';
const steps=[
 {name:'Discover',title:'Start with the right questions.',text:'We map the audience, the problem and the systems you already use. Together, we agree what the first release needs to achieve.',outputs:['Project brief','User journeys','Agreed scope']},
 {name:'Design',title:'Explore it before we build it.',text:'Review the screens, content and interactions in a prototype. Your feedback helps shape the experience before development begins.',outputs:['Interface direction','Interactive prototype','Review decisions']},
 {name:'Develop',title:'Turn decisions into working software.',text:'We build in manageable stages, connect the required systems and share progress for review. Testing covers real tasks and different screen sizes.',outputs:['Working features','Integrations','Responsive checks']},
 {name:'Launch',title:'Go live with a clear handover.',text:'Review the release together, confirm access and prepare the people who will manage it. Agree what support and future improvements look like.',outputs:['Launch checklist','Access & documentation','Handover session']}
];
export default function ProcessJourney(){
 const {ref,index,playing}=useVisibleCycle(4,5000);
 const [chosen,setChosen]=useState<number|null>(null);const active=chosen??index;const step=steps[active];
 return <section ref={ref} id="process" className={'distinct-section delivery-journey '+(playing?'is-playing':'')}>
 <div className="distinct-top"><span>01 / THE DELIVERY PATH</span><span>EVERY STAGE HAS A CLEAR OUTCOME</span></div>
 <div className="identity-intro"><h2>From first question<br/><em>to a working product.</em></h2><p>A shared direction, regular reviews and a clear outcome at every stage. Select a step to see what happens.</p></div>
 <div className="journey-layout"><div className="journey-tabs" aria-label="Project stages">{steps.map((s,i)=><button key={s.name} aria-pressed={active===i} aria-controls="stage-panel" onClick={()=>setChosen(i)} className={active===i?'active':''}><span>0{i+1}</span>{s.name}<i aria-hidden="true">↗</i></button>)}</div>
 <div id="stage-panel" className="journey-panel"><div key={active} className="journey-panel-content"><span className="journey-large" aria-hidden="true">0{active+1}</span><strong className="journey-panel-title">{step.title}</strong><p>{step.text}</p><div className="journey-outputs"><span>WHAT WE AGREE TOGETHER</span>{step.outputs.map(output=><strong key={output}>✓ {output}</strong>)}</div></div></div></div>
 </section>;
}
