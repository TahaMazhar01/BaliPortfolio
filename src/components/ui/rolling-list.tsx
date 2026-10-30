import { useState } from 'react';
const items = [
 {title:'Discover',category:'Research',src:'https://cdn.21st.dev/assets/mirror/47/4710b9d82fb5e24949919a6ec1a00738147367e369316b18c90092e2dc8fbd6f.jpg',alt:'Team discovering insights'},
 {title:'Design',category:'Experience',src:'https://cdn.21st.dev/assets/mirror/a9/a90f49901bb0f47f7427f8c0d40734c44fa87e3ea50fe6578fb218ecf6d9e926.jpg',alt:'Design collaboration'},
 {title:'Develop',category:'Engineering',src:'https://cdn.21st.dev/assets/mirror/f9/f9693912c046c9f085047375fc80177955f2ec175a2da779ad4a718718fedf63.jpg',alt:'Developers coding'},
 {title:'Deploy',category:'Launch',src:'https://cdn.21st.dev/assets/mirror/68/68043ddcb0b723a84f9c2fa6c581b74c3af46af745c21be5bf8d83c802c2780e.jpg',alt:'Product launch'},
];
export function RollingTextList(){
 const [active,setActive]=useState<number|null>(null);
 return <section id="process" className="rolling-process" aria-labelledby="rolling-process-title"><div className="rolling-process-inner"><h2 id="rolling-process-title">05 / THE WAY FORWARD</h2><div className="rolling-process-list" onMouseLeave={()=>setActive(null)}>{items.map((item,i)=><button key={item.title} type="button" className={`rolling-process-row${active===i?' is-active':''}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)} aria-label={`${item.title} — ${item.category}`} aria-pressed={active===i}><span className="rolling-text-window"><span className="rolling-text-track"><span>{item.title}</span><span aria-hidden="true">{item.title}</span></span></span><span className="rolling-category">{item.category}</span><span className="rolling-image"><img src={item.src} alt={item.alt} loading="lazy"/><span/></span></button>)}</div></div></section>;
}
