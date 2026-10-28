window.ConnectivoEntrance=true;
const initializeSectionEntrance=()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const disabled=()=>reduce.matches||document.body.classList.contains('motion-paused');
 const playing=new Set();const groups=[];
 document.querySelectorAll('main section, .case-body, .site-footer').forEach(section=>{
  if(section.classList.contains('work-chapter'))return;
  if(section.id==='connected'||section.id==='systems')return;
  const headings=[...section.querySelectorAll('h1,h2')].filter(el=>el.closest('section')===section||!section.matches('section'));
  const visuals=[...section.querySelectorAll('.bali-stage,.project-plate,.case-art,.studio-composition,.system-map,.technology-stage')];
  const supporting=[...section.querySelectorAll('.section-label,.work-intro,.project-description,.service-item,.process-step,.faq-list,.editorial-grid,.expertise-links,.footer-main,.stream-content>p,.home-studio>p')].filter(el=>!el.querySelector('h1,h2'));
  const units=[...headings.filter(el=>!el.closest('.technology-section')).map(el=>({el,type:'heading'})),...visuals.map(el=>({el,type:'visual'})),...supporting.map(el=>({el,type:'visual'}))];
  units.forEach(unit=>{if(unit.type==='heading'){const inner=document.createElement('span');inner.className='entrance-text';while(unit.el.firstChild)inner.append(unit.el.firstChild);unit.el.append(inner);unit.el.classList.add('entrance-mask');unit.target=inner}else unit.target=unit.el;groups.push(unit)});
 });
 const visible=(el)=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight*.92};
 function settle(){playing.forEach(a=>a.cancel());playing.clear();groups.forEach(g=>{g.target.style.visibility='';g.target.style.translate='';g.target.style.clipPath=''})}
 function play(g){if(g.done)return;g.done=true;g.target.style.visibility='';if(disabled())return;const heading=g.type==='heading';const a=g.target.animate(heading?[{transform:'translateY(110%)'},{transform:'translateY(0)'}]:[{translate:'0 110px',clipPath:'inset(12% 0 0 0)'},{translate:'0 0',clipPath:'inset(0)'}],{duration:heading?950:1250,delay:heading?0:180,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});playing.add(a);a.onfinish=()=>playing.delete(a)}
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const g=groups.find(g=>g.el===entry.target);if(!g)return;if(document.querySelector('.screenshot-intro'))return;play(g);observer.unobserve(g.el)})},{threshold:.12});
 function start(){if(document.querySelector('.screenshot-intro')){requestAnimationFrame(start);return}groups.forEach(g=>{if(disabled()){g.done=true;return}if(visible(g.el))play(g);else observer.observe(g.el)})}
 document.addEventListener('connectivo:motion',()=>{if(disabled())settle()});reduce.addEventListener('change',()=>{if(disabled())settle()});
 document.addEventListener('focusin',e=>{groups.filter(g=>g.el.contains(e.target)).forEach(g=>play(g))});requestAnimationFrame(start);
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initializeSectionEntrance,{once:true});else initializeSectionEntrance();
