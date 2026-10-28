(() => {
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page')});
 document.querySelectorAll('.header-contact').forEach(button=>{const a=document.createElement('a');a.className=button.className;a.href='contact.html';a.innerHTML=button.innerHTML;button.replaceWith(a)});

})();

(() => {
 const hero=document.querySelector('.home-chapters>.hero');
 if(!hero)return;
 const measure=()=>hero.style.setProperty('--hero-pin-top',Math.min(0,innerHeight-hero.offsetHeight)+'px');
 measure();addEventListener('resize',measure);
 if(document.fonts)document.fonts.ready.then(measure);
 if(window.ResizeObserver)new ResizeObserver(measure).observe(hero);
})();

