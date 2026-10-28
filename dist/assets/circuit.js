(() => {
 const section=document.querySelector('.circuit-chapter');if(!section)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const narrow=matchMedia('(max-width:999px)');
 const path=section.querySelector('.circuit-trace');const length=path.getTotalLength();
 const head=document.createElementNS('http://www.w3.org/2000/svg','circle');head.setAttribute('r','5');head.setAttribute('class','circuit-traveller');head.setAttribute('aria-hidden','true');path.after(head);
 let frame=null;
 const clamp=x=>Math.max(0,Math.min(1,x));
 function update(){
  frame=null;const r=section.getBoundingClientRect();
  const paused=reduced.matches||document.body.classList.contains('motion-paused');
  const progress=clamp((innerHeight-r.top)/(innerHeight+r.height));
  // One scroll position drives every layer; reversing scroll reverses the scene.
  const depth=paused?0:(.5-progress)*2;
  const amount=narrow.matches?.28:1;
  section.style.setProperty('--circuit-copy-y',`${depth*38*amount}px`);
  section.style.setProperty('--circuit-scene-y',`${depth*-64*amount}px`);
  section.style.setProperty('--circuit-grid-y',`${depth*28*amount}px`);
  section.style.setProperty('--circuit-plate-y',`${depth*-24*amount}px`);
  const route=paused?1:clamp((progress-.08)/.84);
  section.style.setProperty('--route-progress',route);
  const point=path.getPointAtLength(length*route);
  head.setAttribute('cx',point.x);head.setAttribute('cy',point.y);
  head.style.opacity=paused||route===0||route===1?'0':'1';
  section.classList.toggle('parallax-visible',!paused&&r.top<innerHeight&&r.bottom>0);
 }
 function schedule(){if(frame===null&&!document.hidden)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 document.addEventListener('connectivo:motion',schedule);reduced.addEventListener('change',schedule);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame!==null){cancelAnimationFrame(frame);frame=null}else schedule()});
 addEventListener('pageshow',schedule);update();
})();
