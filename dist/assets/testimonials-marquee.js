(()=>{
 const section=document.querySelector('.testimonials-marquee');if(!section)return;
 const button=section.querySelector('.tm-toggle');
 button?.addEventListener('click',()=>{const paused=section.classList.toggle('tm-paused');button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play reviews':'Pause reviews'});
 const observer=new IntersectionObserver(entries=>{section.classList.toggle('tm-offscreen',!entries[0].isIntersecting)});observer.observe(section);
 document.addEventListener('visibilitychange',()=>{section.classList.toggle('tm-offscreen',document.hidden||section.getBoundingClientRect().top>=innerHeight||section.getBoundingClientRect().bottom<=0)});
})();
