const conversations = [
  {image:0, title:'Bring your context', detail:'Your goals. Your customers. Your next idea.'},
  {image:1, title:'Shape the direction', detail:'Review the screens. Make decisions together.'},
  {image:4, title:'Stay connected', detail:'Clear feedback at every milestone.'},
  {image:7, title:'Build what comes next', detail:'From the first conversation to launch.'},
];
export default function WorkingTogether(){return <section className="working-together" id="working-together" aria-labelledby="together-title">
  <div className="together-copy"><p className="eyebrow">WORKING TOGETHER</p><h2 id="together-title">Good work starts<br />with a <em>conversation.</em></h2><p>Bring your ideas, questions and current challenges. We’ll shape a clear direction together, with shared feedback from the first screen to launch.</p><div className="together-actions"><button type="button" data-contact>Let’s talk <span aria-hidden="true">↗</span></button><a href="#process">Our process ↗</a></div><div className="together-values"><span>Clear context</span><span>Shared decisions</span><span>Connected delivery</span></div></div>
  <div className="together-portraits" aria-label="How we collaborate">
    {[0,1].map(col=><div className="together-column" key={col}>{conversations.filter((_,i)=>i%2===col).map(c=><article className="conversation-card" key={c.image}><img src={`/assets/studio-portraits/person-${c.image}.jpg`} alt="" loading="lazy" /><span className="conversation-status" aria-hidden="true">↗</span><div className="conversation-caption"><h3>{c.title}</h3><p>{c.detail}</p></div></article>)}</div>)}
  </div>
</section>}
