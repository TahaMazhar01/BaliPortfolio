(()=>{
 const section=document.querySelector('.testimonials-marquee');if(!section)return;
 const button=section.querySelector('.tm-toggle');
 button?.addEventListener('click',()=>{const paused=section.classList.toggle('tm-paused');button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play reviews':'Pause reviews'});
 const observer=new IntersectionObserver(entries=>{section.classList.toggle('tm-offscreen',!entries[0].isIntersecting)});observer.observe(section);
 document.addEventListener('visibilitychange',()=>{section.classList.toggle('tm-offscreen',document.hidden||section.getBoundingClientRect().top>=innerHeight||section.getBoundingClientRect().bottom<=0)});
})();
/* Keep every review available when compact layouts use two rows. */
(()=>{const rows=[...document.querySelectorAll('.tm-row')];if(rows.length!==3)return;const original=rows.map(r=>r.innerHTML),compact=matchMedia('(max-width:600px), (max-height:780px)');function layout(){rows.forEach((r,i)=>r.innerHTML=original[i]);if(!compact.matches)return;const extra=[...rows[2].querySelector('.tm-group').children];extra.forEach((card,i)=>rows[i%2].querySelectorAll('.tm-group').forEach(group=>group.append(card.cloneNode(true))))}compact.addEventListener('change',layout);layout()})();
