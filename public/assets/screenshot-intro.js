(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pages=[['petty-cash-overview.jpg','Petty Cash'],['schedio-pipeline.jpg','Schedio'],['safequote-site.jpg','The Safe Quote'],['hrms-command.jpg','HRMS'],['bla-checker-dashboard.jpg','BLA Checker'],['voip-dashboard.jpg','VoIP Portal'],['qa-dashboard.jpg','Quality Assurance'],['crm/dashboard.webp','LeadFlow CRM']];
 function start(){
  const replay=new URLSearchParams(location.search).has('intro');
  if(!replay)return; // Keep the cinematic intro available explicitly; never block a normal visit.
  let seen=false;try{seen=sessionStorage.getItem('connectivo-grid-v3')==='1'}catch(_){}
  if(reduced.matches||(!replay&&seen)||document.body.classList.contains('inner-page'))return;
  try{sessionStorage.setItem('connectivo-grid-v3','1')}catch(_){}
  const intro=document.createElement('div');intro.className='screenshot-intro';intro.setAttribute('role','dialog');intro.setAttribute('aria-label','Go Connectivo introduction');intro.setAttribute('aria-modal','true');
  intro.innerHTML=`<div class="intro-brand">GO CONNECTIVO<span>IDEAS INTO MOTION / STUDIO INDEX</span></div><button class="intro-skip">Skip intro ↗</button><div class="intro-mosaic" aria-hidden="true">${pages.map(([id,name],i)=>`<figure style="--tile:${i}"><img src="assets/${id}" alt=""><figcaption>0${i+1} / ${name}</figcaption></figure>`).join('')}</div><div class="intro-corner"><img src="assets/bali-mascot.webp" alt=""><span>YOUR NEXT<br>CHAPTER ↗</span></div><div class="intro-meter" aria-hidden="true"><span>OPENING THE STUDIO</span><strong>0<small>%</small></strong><i></i></div>`;
  const priorFocus=document.activeElement;const siblings=[...document.body.children].filter(el=>el instanceof HTMLElement&&!['SCRIPT','STYLE'].includes(el.tagName));const oldInert=siblings.map(el=>el.inert);siblings.forEach(el=>el.inert=true);document.body.append(intro);document.documentElement.classList.add('intro-running');intro.querySelector('button').focus({preventScroll:true});
  let ended=false,raf,timer;const finish=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);clearTimeout(timer);intro.classList.add('intro-exit');siblings.forEach((el,i)=>el.inert=oldInert[i]);document.documentElement.classList.remove('intro-running');setTimeout(()=>intro.remove(),750);if(priorFocus&&priorFocus!==document.body)priorFocus.focus({preventScroll:true});reduced.removeEventListener('change',finish)};
  intro.querySelector('button').addEventListener('click',finish);intro.addEventListener('keydown',e=>{if(e.key==='Escape')finish();if(e.key==='Tab'){e.preventDefault();intro.querySelector('button').focus()}});reduced.addEventListener('change',finish);
  const started=performance.now();let ready=false;const images=[...intro.querySelectorAll('img')];Promise.allSettled(images.map(img=>img.decode())).then(()=>ready=true);
  function tick(now){if(ended)return;const elapsed=now-started;const progress=Math.min(ready?100:94,Math.floor(elapsed/28));intro.querySelector('strong').innerHTML=progress+'<small>%</small>';intro.style.setProperty('--progress',progress/100);intro.querySelectorAll('.intro-mosaic figure').forEach((tile,i)=>tile.classList.toggle('tile-visible',progress>=(i+1)*10));if(progress===100){intro.classList.add('intro-complete');timer=setTimeout(finish,320)}else raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);timer=setTimeout(finish,6500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
