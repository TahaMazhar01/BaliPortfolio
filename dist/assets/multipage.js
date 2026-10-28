(() => {
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page')});

})();

(() => {
 const hero=document.querySelector('.home-chapters>.hero');
 if(!hero)return;
 const measure=()=>hero.style.setProperty('--hero-pin-top',Math.min(0,innerHeight-hero.offsetHeight)+'px');
 measure();addEventListener('resize',measure);
 if(document.fonts)document.fonts.ready.then(measure);
 if(window.ResizeObserver)new ResizeObserver(measure).observe(hero);
})();

