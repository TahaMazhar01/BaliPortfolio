import { useState } from 'react';
import { useVisibleCycle } from '../useVisibleCycle';
const items = [
 {title:'Discover',category:'Research',src:'/assets/reference-previews/process-1.webp',alt:'Team discovering insights'},
 {title:'Design',category:'Experience',src:'/assets/reference-previews/process-2.webp',alt:'Design collaboration'},
 {title:'Develop',category:'Engineering',src:'/assets/reference-previews/process-3.webp',alt:'Developers coding'},
 {title:'Deploy',category:'Launch',src:'/assets/reference-previews/process-4.webp',alt:'Product launch'},
];
export function RollingTextList(){
 const { ref, index } = useVisibleCycle(items.length, 2800);
 const [manual,setActive]=useState<number|null>(null);
 const active = manual ?? index;
 return <section ref={ref} id="process" className="rolling-process" aria-labelledby="rolling-process-title"><div className="rolling-process-inner"><h2 id="rolling-process-title">05 / THE WAY FORWARD</h2><div className="rolling-process-list" onMouseLeave={()=>setActive(null)}>{items.map((item,i)=><button key={item.title} type="button" className={`rolling-process-row${active===i?' is-active':''}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)} aria-label={`${item.title} — ${item.category}`} aria-pressed={active===i}><span className="rolling-text-window"><span className="rolling-text-track"><span>{item.title}</span><span aria-hidden="true">{item.title}</span></span></span><span className="rolling-category">{item.category}</span><span className="rolling-image"><img src={item.src} alt={item.alt} loading="lazy"/><span/></span></button>)}</div></div></section>;
}

