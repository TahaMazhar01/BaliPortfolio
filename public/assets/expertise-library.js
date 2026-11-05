/* Wheel geometry and spring/momentum constants follow the supplied WheelCarousel. */
(async()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');const reduced=()=>media.matches||document.body.classList.contains('motion-paused');
 const collections=await fetch('/assets/expertise-collections.json').then(r=>{if(!r.ok)throw Error('Collections failed');return r.json()});
 document.querySelectorAll('[data-wheel]').forEach(section=>{
  const key=section.dataset.wheel,items=collections[key],stage=section.querySelector('.wheel-stage'),options=[...stage.querySelectorAll('.wheel-option')];
  const photo=section.querySelector('.wheel-photo'),title=section.querySelector('.wheel-detail h3'),description=section.querySelector('.wheel-detail p'),tags=section.querySelector('.wheel-tags'),link=section.querySelector('.wheel-link');
  let rotation=0,selected=-1,velocity=0,frame=null,dragging=false,originY=0,originX=0,touchDrag=false,originRotation=0,previous=0;
  const wrap=n=>((n%items.length)+items.length)%items.length;
  let onScreen=false, autoTimer=null, resumeAt=0;
  const prepared=new Map();
  function warm(index){const item=items[wrap(index)];if(prepared.has(item.image))return;const image=new Image();image.alt=item.imageAlt;image.draggable=false;image.src=item.image;prepared.set(item.image,image);image.decode().catch(()=>{});}
  function prepareNearby(index){[index,index+1,index+2,index-1].forEach(warm);const keep=new Set([index,index+1,index+2,index-1].map(i=>items[wrap(i)].image));prepared.forEach((_,src)=>{if(!keep.has(src))prepared.delete(src)});}
  function manual(){resumeAt=Date.now()+2500;if(frame!==null){cancelAnimationFrame(frame);frame=null;}}
  function autoplay(delay=1800){clearTimeout(autoTimer);if(!onScreen||document.hidden||reduced()||section.closest('[inert]'))return;prepareNearby(Math.max(0,selected));autoTimer=setTimeout(()=>{if(!dragging&&Date.now()>=resumeAt&&!section.querySelector(':focus-visible')&&!document.querySelector('.expertise-preview-dialog')){const from=rotation,to=Math.round(rotation)+1,start=performance.now();const glide=now=>{const t=Math.min(1,(now-start)/420);rotation=from+(to-from)*(1-Math.pow(1-t,3));render();frame=t<1?requestAnimationFrame(glide):null;};if(frame!==null)cancelAnimationFrame(frame);frame=requestAnimationFrame(glide);}autoplay();},delay);}
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;if(!onScreen&&frame!==null){cancelAnimationFrame(frame);frame=null;}autoplay(650);},{threshold:.2}).observe(section);
  section.addEventListener('connectivo:coverage',()=>autoplay(650));
  document.addEventListener('visibilitychange',()=>autoplay(650));
  media.addEventListener('change',()=>autoplay(650));
  ['pointerdown','wheel','keydown'].forEach(type=>section.addEventListener(type,manual,{passive:true,capture:true}));
  function offset(i){let d=i-rotation;while(d>items.length/2)d-=items.length;while(d<-items.length/2)d+=items.length;return d}
  function render(){
   const compact=innerWidth<=600,radius=compact?190:320,visible=7;
   options.forEach((el,i)=>{const d=offset(i),angle=d*14,radians=angle*Math.PI/180;el.style.transform=`translate(${-radius*(1-Math.cos(radians))}px,${radius*Math.sin(radians)}px) translateY(-50%) rotate(${angle}deg) scale(${1-Math.min(Math.abs(d)*.04,.45)})`;el.style.opacity=Math.max(0,Math.cos(Math.min(Math.abs(d)/visible,1)*Math.PI/2));el.setAttribute('aria-selected',String(Math.abs(d)<.5));});
   const next=wrap(Math.round(rotation));stage.setAttribute('aria-activedescendant',`${key}-option-${next}`);if(next===selected)return;selected=next;const item=items[next];
   title.textContent=item.title;description.textContent=item.description;tags.replaceChildren(...item.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));link.href=item.url;link.textContent=item.link;link.target=item.url.startsWith('http')?'_blank':'_self';link.rel='noopener noreferrer';
   section.querySelector('.preview-source').textContent=item.caption||item.imageAlt;
   section.querySelector('.preview-type').textContent=key==='ai'?'CAPABILITY / VISUAL REFERENCE':key==='themes'?'WEBSITE / THEME PREVIEW':'APP / INTERFACE CONCEPT';
   const credit=section.querySelector('.preview-credit');credit.href=item.source||item.url;credit.hidden=!(item.source||item.url.startsWith('http'));
   section.querySelector('.wheel-counter').textContent=String(next+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');section.querySelector('.wheel-announcement').textContent=item.label+', item '+(next+1)+' of '+items.length;
   if(photo.querySelector('img')?.getAttribute('src')!==item.image){
    const image=prepared.get(item.image)||new Image();image.alt=item.imageAlt;image.draggable=false;if(!image.getAttribute('src'))image.src=item.image;
    image.style.opacity='1';image.style.transition='none';photo.replaceChildren(image);
   }
   if(onScreen)prepareNearby(next);
  }
  function tick(){frame=null;let run=false;if(!dragging&&Math.abs(velocity)>.0008&&!reduced()){rotation+=velocity;velocity*=.9;run=true}else if(!dragging){velocity=0;const target=Math.round(rotation),delta=target-rotation;if(Math.abs(delta)>.001&&!reduced()){rotation+=delta*.22;run=true}else rotation=target}render();if(run)frame=requestAnimationFrame(tick)}
  function animate(){if(frame===null)frame=requestAnimationFrame(tick)}
  function move(amount){manual();velocity=0;rotation=Math.round(rotation)+amount;render();animate()}
  stage.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();const delta=e.deltaY*(e.deltaMode===1?16:1)*.008;rotation+=delta;velocity=delta*.2;render();animate()},{passive:false});
  stage.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;dragging=true;stage.classList.add('dragging');velocity=0;originY=e.clientY;originX=e.clientX;touchDrag=e.pointerType==='touch'&&innerWidth<=700;originRotation=rotation;previous=rotation;stage.setPointerCapture(e.pointerId);stage.focus({preventScroll:true})});
  stage.addEventListener('pointermove',e=>{if(!dragging)return;const delta=touchDrag?e.clientX-originX:e.clientY-originY;const next=originRotation-delta*.02;velocity=next-previous;previous=next;rotation=next;render()});
  function end(e){if(!dragging)return;dragging=false;stage.classList.remove('dragging');if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);animate()}
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  stage.addEventListener('keydown',e=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home')move(-selected);else if(e.key==='End')move(items.length-1-selected);else move(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)}});
  section.querySelector('.preview-expand').addEventListener('click',()=>{
   const item=items[selected],dialog=document.createElement('dialog');dialog.className='expertise-preview-dialog';dialog.setAttribute('aria-label',item.label+' full preview');
   const heading=document.createElement('div'),text=document.createElement('span'),close=document.createElement('button'),image=new Image();text.textContent=item.caption||item.imageAlt;close.textContent='Close ×';close.setAttribute('aria-label','Close image preview');close.addEventListener('click',()=>dialog.close());heading.append(text,close);image.src=item.image;image.alt=item.imageAlt;dialog.append(heading,image);document.body.append(dialog);dialog.addEventListener('close',()=>{dialog.remove();section.querySelector('.preview-expand').focus({preventScroll:true})},{once:true});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.showModal();
  });
  section.querySelector('[data-wheel-prev]').addEventListener('click',()=>move(-1));section.querySelector('[data-wheel-next]').addEventListener('click',()=>move(1));addEventListener('resize',render);media.addEventListener('change',()=>{velocity=0;rotation=Math.round(rotation);render()});render();
 });
 const root=document.querySelector('.tool-directory');if(!root)return;const tools=await fetch('assets/expertise-tools.json').then(r=>{if(!r.ok)throw Error('Tools failed');return r.json()});let category='All',page=0;const pageSize=16,search=root.querySelector('input'),grid=root.querySelector('.tool-grid'),prev=root.querySelector('[data-tools-prev]'),next=root.querySelector('[data-tools-next]');
 const aliases={'AI & RAG':'rag llm model artificial intelligence agents embeddings','Automation & voice':'voice speech automation workflow','Web & CMS':'themes website cms ecommerce'};
 function update(){const query=search.value.trim().toLowerCase();const filtered=tools.filter(t=>(category==='All'||t.category===category)&&`${t.name} ${t.description} ${t.category} ${aliases[t.category]||''}`.toLowerCase().includes(query));const pages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(page,pages-1);grid.replaceChildren(...filtered.slice(page*pageSize,(page+1)*pageSize).map(t=>{const a=document.createElement('a');a.className='tool-card';a.href=t.url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',t.name+' — '+t.description+' (opens official site)');const box=document.createElement('div');box.className='tool-logo';const image=new Image();image.src=t.logo;image.alt='';image.width=28;image.height=28;box.append(image);const copy=document.createElement('div'),name=document.createElement('strong'),desc=document.createElement('small');name.textContent=t.name;desc.textContent=t.description;copy.append(name,desc);const arrow=document.createElement('span');arrow.className='tool-arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');a.append(box,copy,arrow);return a}));root.querySelector('.tool-result-count').textContent=filtered.length+' of '+tools.length+' tools';root.querySelector('.tool-page-number').textContent='PAGE '+(page+1)+' / '+pages;root.querySelector('.tool-empty').hidden=filtered.length>0;prev.disabled=page===0;next.disabled=page===pages-1;root.querySelectorAll('[data-category]').forEach(b=>{const active=b.dataset.category===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})}
 search.addEventListener('input',()=>{page=0;update()});root.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;page=0;update()}));prev.addEventListener('click',()=>{page--;update()});next.addEventListener('click',()=>{page++;update()});update();
})().catch(error=>{console.error('Expertise library:',error);const root=document.querySelector('.tool-directory');if(root){root.querySelector('.tool-empty').hidden=false;root.querySelector('.tool-empty').textContent='The toolkit could not load. Please refresh the page.'}});
