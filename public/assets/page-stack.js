(() => {
 const main=document.querySelector('main');if(!main)return;
 // Replace the isolated home/work stacks with a single shared stack per page.
 main.querySelectorAll(':scope > .chapter-stack, :scope > .work-cinema').forEach(group=>{group.replaceWith(...group.childNodes)});
 const sections=[...main.children].filter(el=>el.matches('section,footer,.case-body'));
 if(sections.length<2)return;
 document.body.classList.add('has-page-stack');
 const stack=document.createElement('div');stack.className='page-stack';sections[0].before(stack);
 const items=sections.map((section,index)=>{
  const layer=document.createElement('div');layer.className='page-stack-layer';layer.style.zIndex=index+1;
  const surface=document.createElement('div');surface.className='page-stack-surface';
  const shade=document.createElement('div');shade.className='page-stack-shade';shade.setAttribute('aria-hidden','true');
  const bg=getComputedStyle(section).backgroundColor;surface.style.background=bg==='rgba(0, 0, 0, 0)'?'#fff':bg;
  section.classList.add('page-stack-content');surface.append(section);layer.append(surface,shade);stack.append(layer);
  return {layer,surface,shade,section};
 });
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=null;
 function update(){frame=null;const enabled=!reduced.matches&&!document.body.classList.contains('motion-paused');stack.classList.toggle('stack-disabled',!enabled);const height=innerHeight;
  // Read all geometry before writes to avoid forcing layout for each card.
  const geometry=items.map(({layer})=>({height:layer.offsetHeight,top:layer.getBoundingClientRect().top}));
  const mobile=innerWidth<=700;
  items.forEach(({layer,surface,shade},index)=>{
   const pin=Math.min(0,height-geometry[index].height)+'px';
   if(layer.style.getPropertyValue('--pin-top')!==pin)layer.style.setProperty('--pin-top',pin);
   const next=geometry[index+1];const progress=enabled&&next?Math.max(0,Math.min(1,1-next.top/height)):0;
   surface.style.transform=progress?`scale(${1-progress*(mobile?.04:.1)})`:'';shade.style.opacity=progress*(mobile?.3:.55);
   surface.style.willChange=progress>0&&progress<1?'transform':'';
   surface.inert=progress>=.999;layer.dataset.covered=String(progress>=.999);
  });
 }
 function schedule(){if(frame===null&&!document.hidden)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);
 reduced.addEventListener('change',schedule);document.addEventListener('connectivo:motion',schedule);document.addEventListener('visibilitychange',schedule);
 if(window.ResizeObserver){const observer=new ResizeObserver(schedule);items.forEach(i=>observer.observe(i.surface))}
 if(document.fonts)document.fonts.ready.then(schedule);update();
})();
