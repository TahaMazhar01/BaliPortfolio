/* Vanilla adaptation of the supplied SphereImageGrid: Fibonacci positions,
   rotation matrices, depth scaling, momentum and logo spotlight. */
(async()=>{
  const roots=[...document.querySelectorAll('.tool-sphere-section,.technology-section')].filter(r=>r.querySelector('.tool-sphere'));
  if(!roots.length)return;
  const all=await fetch('/assets/expertise-tools.json').then(r=>{if(!r.ok)throw Error('Tools unavailable');return r.json()});
  roots.forEach(root=>{
    const stage=root.querySelector('.tool-sphere');
    if(!stage||stage.dataset.sphereActive==='true')return;
    stage.dataset.sphereActive='true';
    const
      search=root.querySelector('#sphere-search'),
      picker=root.querySelector('#sphere-picker'),
      pause=root.querySelector('[data-sphere-pause]'),
      reduced=matchMedia('(prefers-reduced-motion:reduce)'),
      inTech=root.classList.contains('technology-section');
    let tools=matchMedia('(max-width:700px)').matches?all.filter((_,i)=>i%2===0):all,nodes=[],points=[],angleX=.26,angleY=.26,vx=0,vy=0,size=stage.clientWidth||320,frame=null,last=0,lastDraw=0,visible=false,userPaused=false,hover=false,drag=null,moved=false,front=0;
    const covered=()=>root.closest('[data-stack-surface]')?.inert;
    const motion=()=>!covered()&&!reduced.matches&&!document.body.classList.contains('motion-paused')&&!userPaused&&!hover&&!document.hidden;

    function modal(t,origin){
      const d=document.createElement('dialog');
      d.className='gallery-dialog tool-sphere-dialog';
      d.setAttribute('aria-label',t.name);
      const head=document.createElement('div');
      head.className='gallery-dialog-head';
      const title=document.createElement('strong');
      title.textContent=t.name;
      const close=document.createElement('button');
      close.textContent='Close ×';
      close.onclick=()=>d.close();
      head.append(title,close);
      const img=new Image();
      img.src=t.logo;
      img.alt=t.name;
      if(t.hex==='FFFFFF')img.style.background='#242a34';
      const p=document.createElement('p');
      p.textContent=t.description+' · '+t.category;
      const a=document.createElement('a');
      a.href=t.url;
      a.target='_blank';
      a.rel='noopener noreferrer';
      a.textContent='Visit official site ↗';
      d.append(head,img,p,a);
      document.body.append(d);
      hover=true;
      d.addEventListener('click',e=>{if(e.target===d)d.close()});
      d.addEventListener('close',()=>{d.remove();hover=false;stage.focus({preventScroll:true});schedule()},{once:true});
      d.showModal();
    }

    function rebuild(){
      nodes.forEach(n=>n.remove());
      nodes=[];points=[];
      const golden=Math.PI*(3-Math.sqrt(5));
      tools.forEach((t,i)=>{
        const y=1-2*(i+.5)/tools.length,r=Math.sqrt(1-y*y);
        points.push({x:Math.cos(i*golden)*r,y,z:Math.sin(i*golden)*r});
        const n=document.createElement('button');
        n.type='button';
        n.className='sphere-logo';
        if(t.hex==='FFFFFF')n.style.background='#242a34';
        n.tabIndex=-1;
        n.setAttribute('aria-label',t.name);
        n.title=t.name;
        const img=new Image();
        img.decoding='async';
        img.loading='lazy';
        img.src=t.logo;
        img.alt='';
        img.draggable=false;
        n.append(img);
        n.dataset.toolIndex=i;
        stage.append(n);
        nodes.push(n);
      });
      applySizes();
      draw();
    }

    function applySizes(){
      const base=size*(inTech?.13:.15)+'px';
      for(let i=0;i<nodes.length;i++){
        nodes[i].style.width=base;
        nodes[i].style.height=base;
      }
    }

    function draw(){
      const radius=size*(inTech?.355:.35),
        base=size*(inTech?.13:.15),
        gap=inTech?3:8,
        cx=Math.cos(angleX),sx=Math.sin(angleX),
        cy=Math.cos(angleY),sy=Math.sin(angleY);
      let best=-Infinity;
      const positions=points.map(p=>{
        if(points.length===1)return{x:0,y:0,z:1,scale:1};
        let x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx;
        z=p.y*sx+z*cx;
        return{x:x*radius,y:y*radius,z,scale:Math.max(.36,1-Math.hypot(x,y)*.6)*(.8+(z+1)*.15)};
      });
      positions.forEach((p,i)=>{
        const n=nodes[i];
        let scale=p.scale;
        for(let j=0;j<positions.length;j++){
          if(j===i||positions[j].z<=p.z||positions[j].z<-.12)continue;
          const q=positions[j],dx=p.x-q.x,dy=p.y-q.y,min=base*(p.scale+q.scale)/2+gap;
          if(dx*dx+dy*dy<min*min){const dist=Math.hypot(dx,dy);if(dist<min)scale=Math.min(scale,p.scale*Math.max(.65,dist/min));}
        }
        const shown=p.z>-.14;
        n.style.transform=`translate3d(calc(-50% + ${p.x.toFixed(1)}px),calc(-50% + ${p.y.toFixed(1)}px),0) scale(${scale.toFixed(3)})`;
        n.style.opacity=shown?Math.min(1,(p.z+.14)/.18).toFixed(2):'0';
        const vis=shown?'visible':'hidden';
        if(n._vis!==vis){n._vis=vis;n.style.visibility=vis;}
        const zi=Math.round(100+p.z*100);
        if(n._zi!==zi){n._zi=zi;n.style.zIndex=zi;}
        if(p.z>best){best=p.z;front=i;}
      });
    }

    function tick(now){
      frame=null;
      const dt=Math.min(2,(now-last)/16.67||1);
      last=now;
      if(!visible||covered())return;
      if(drag||now-lastDraw>=30){
        lastDraw=now;
        if(!drag&&motion()){
          angleY+=.0025*dt+vy*dt;
          angleX+=vx*dt;
          vx*=Math.pow(.96,dt);
          vy*=Math.pow(.96,dt);
        }
        draw();
      }
      if(motion()||drag)schedule();
    }

    function schedule(){
      if(frame===null&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    }

    stage.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return;
      drag={target:e.target.closest('.sphere-logo'),x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,touch:e.pointerType==='touch'};
      moved=false;
      vx=vy=0;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove',e=>{
      if(!drag)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)moved=true;
      vy=Math.max(-.1,Math.min(.1,dx*.008));
      vx=drag.touch?0:Math.max(-.1,Math.min(.1,-dy*.008));
      angleY+=vy;
      angleX+=vx;
      drag.x=e.clientX;
      drag.y=e.clientY;
      draw();
    });
    const end=e=>{
      const target=drag?.target;
      if(e.type==='pointerup'&&!moved&&target)modal(tools[Number(target.dataset.toolIndex)],target);
      drag=null;
      if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
      schedule();
    };
    stage.addEventListener('pointerup',end);
    stage.addEventListener('pointercancel',end);
    stage.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hover=true});
    stage.addEventListener('pointerleave',()=>{hover=false;schedule()});
    stage.addEventListener('keydown',e=>{
      if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter'].includes(e.key)){
        e.preventDefault();
        if(e.key==='Enter')modal(tools[front],stage);
        else{
          angleY+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0;
          angleX+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;
          draw();
        }
      }
    });

    pause?.addEventListener('click',()=>{
      userPaused=!userPaused;
      pause.setAttribute('aria-pressed',userPaused);
      pause.textContent=userPaused?'Resume rotation':'Pause rotation';
      schedule();
    });
    const btnL=root.querySelector('[data-sphere-left]'),btnR=root.querySelector('[data-sphere-right]');
    if(btnL)btnL.onclick=()=>{angleY-=.3;draw()};
    if(btnR)btnR.onclick=()=>{angleY+=.3;draw()};

    new ResizeObserver(()=>{size=stage.clientWidth||320;applySizes();draw()}).observe(stage);
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()}).observe(stage);
    reduced.addEventListener('change',schedule);
    document.addEventListener('visibilitychange',schedule);
    document.addEventListener('connectivo:motion',schedule);
    root.addEventListener('connectivo:coverage',schedule);
    size=stage.clientWidth||320;
    rebuild();
  });
})().catch(e=>{
  console.error(e);
  const count=document.querySelector('.sphere-count');
  if(count)count.textContent='Collection could not load. Please refresh.';
});
