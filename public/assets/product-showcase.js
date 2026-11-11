(()=>{
const root=document.querySelector('.product-showcase');if(!root)return;
const tabs=[...root.querySelectorAll('.product-tabs [role=tab]')],panels=[...root.querySelectorAll('[role=tabpanel]')],reduced=matchMedia('(prefers-reduced-motion:reduce)');
let timers=[],active='web',visible=false;
const paused=()=>reduced.matches||document.body.classList.contains('motion-paused');
function stopWeb(){root.classList.remove('gallery-running','app-gallery-running')}
function replayWeb(){const play=visible&&!paused()&&!document.hidden;root.classList.toggle('gallery-running',play&&active==='web');root.classList.toggle('app-gallery-running',play&&active==='app')}
function resetAI(){root.dispatchEvent(new Event('ai-reset'))}
function select(index,focus=false){stopWeb();resetAI();const tab=tabs[index];active=tab.dataset.cap;tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',selected);t.tabIndex=selected?0:-1});panels.forEach(p=>{p.hidden=p.id!==tab.getAttribute('aria-controls');p.classList.remove('is-entering');if(!p.hidden){p.classList.add('is-entering');p.querySelectorAll('img[loading="lazy"]').forEach(img=>img.loading='eager')}});if(focus)tab.focus({preventScroll:true});replayWeb()}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>select(index));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();select(next,true)})});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;replayWeb()},{threshold:0}).observe(root);
reduced.addEventListener('change',replayWeb);document.addEventListener('visibilitychange',replayWeb);document.addEventListener('connectivo:motion',replayWeb);
})();
