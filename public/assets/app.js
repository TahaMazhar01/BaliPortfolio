(() => {
  'use strict';
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let storedMotion;
  try { storedMotion = localStorage.getItem('connectivo-motion'); } catch (_) {}
  let motionEnabled = !reduced.matches && storedMotion !== 'paused';
  const motionButton = $('.motion-toggle');
  const toast = $('#toast');
  let toastTimer;
  let heroTimeline;
  let animationReady = false;
  let revealObserver;
  const revealTweens = new Set();

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
  }
  function settleMotion() {
    if (heroTimeline) { heroTimeline.progress(1).kill(); heroTimeline = null; }
    revealTweens.forEach(t => { t.progress(1).kill(); });
    revealTweens.clear();
    if (revealObserver) revealObserver.disconnect();
    if (window.gsap) gsap.set('.reveal, .hero-enter, .hero h1 > span, .hero-visual, .site-header', {clearProps:'opacity,visibility,transform'});
  }
  function applyMotion() {
    document.body.classList.toggle('motion-paused', !motionEnabled);
    motionButton?.setAttribute('aria-pressed', String(!motionEnabled));
    const label = reduced.matches ? 'Motion reduced by your system preference' : motionEnabled ? 'Pause animations' : 'Enable animations';
    motionButton?.setAttribute('aria-label', label);
    if (motionButton) motionButton.title = label;
    document.dispatchEvent(new CustomEvent('connectivo:motion', {detail:{enabled:motionEnabled}}));
    if (!motionEnabled) settleMotion();
  }
  function setupAnimations() {
    if(window.ConnectivoEntrance) return;
    if (!motionEnabled || !window.gsap || animationReady) return;
    animationReady = true;
    heroTimeline = gsap.timeline({defaults:{ease:'power3.out'}})
      .from('.site-header', {opacity:0,y:-12,duration:.75}, 0)
      .from('.hero h1 > span', {opacity:0,y:34,duration:1.05,stagger:.12}, .14)
      .from('.hero-identity .hero-enter', {opacity:0,y:13,duration:.8,stagger:.14}, .25)
      .from('.hero-visual', {y:18,duration:1.05}, .05)
      .from('.hero-rail', {opacity:0,y:20,duration:.85}, .55)
      .from('.hero-actions', {opacity:0,y:14,duration:.8}, .8);
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      revealObserver.unobserve(entry.target);
      if (!motionEnabled) return;
      let tween;
      tween = gsap.from(entry.target,{opacity:0,y:24,duration:.85,ease:'power2.out',clearProps:'opacity,transform',onComplete:()=>revealTweens.delete(tween)});
      revealTweens.add(tween);
    }),{threshold:.12,rootMargin:'0px 0px -25px 0px'});
    $$('.reveal').forEach(el=>revealObserver.observe(el));
  }
  motionButton?.addEventListener('click', () => {
    if (reduced.matches) { showToast('Motion follows your system preference.'); return; }
    motionEnabled = !motionEnabled;
    try { localStorage.setItem('connectivo-motion',motionEnabled?'enabled':'paused'); } catch (_) {}
    applyMotion();
    if (motionEnabled && !animationReady) { animationReady = true; }
  });
  reduced.addEventListener('change', () => {
    let preference;
    try { preference = localStorage.getItem('connectivo-motion'); } catch (_) {}
    motionEnabled = !reduced.matches && preference !== 'paused';
    applyMotion();
  });
  applyMotion();
  if(document.fonts) document.fonts.ready.then(setupAnimations); else setupAnimations();

  // Native menu and dialog focus are kept outside the transformed sticky surfaces.
  const menuDialog = $('#menu-dialog');
  const menuButton = $('.menu-toggle');
  function closeMenu() { if(menuDialog.open) menuDialog.close(); }
  menuButton.addEventListener('click', () => openDialog(menuDialog));
  $$('#menu-dialog nav a, #menu-dialog .brand').forEach(a=>a.addEventListener('click',closeMenu));
  const wide = matchMedia('(min-width: 1000px)');
  wide.addEventListener('change',e=>{if(e.matches) closeMenu();});
  $$('[data-workflow-demo]').forEach(b=>b.addEventListener('click',()=>openDialog($('#workflow-dialog'))));

  // The progress rail follows the actual reading position; no timer or fake metrics.
  const progressBar = $('.page-progress i');
  const rail = $('.timeline-rail');
  const railLine = $('.timeline-progress');
  const railMarker = $('.timeline-rail > b');
  const grid = $('.work-grid');
  let scrollTick = false;
    if (document.body.classList.contains('has-page-stack')) return;
  function updateReadingPosition() {
    scrollTick = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    const p = range > 0 ? Math.max(0, Math.min(1,scrollY/range)) : 0;
    progressBar.style.transform = `scaleX(${p})`;
    if(rail && !grid.classList.contains('filtered')) {
      const box = rail.getBoundingClientRect();
      const travel = Math.max(0, Math.min(box.height,innerHeight*.5-box.top));
      railLine.style.transform = `scaleY(${box.height?travel/box.height:0})`;
      railMarker.style.transform = `translateY(${travel}px) rotate(${motionEnabled?travel/Math.max(box.height,1)*1800:0}deg)`;
    }
  }
  function onScroll() { if(!scrollTick){scrollTick=true;requestAnimationFrame(updateReadingPosition);} }
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',onScroll,{passive:true});
  updateReadingPosition();

  const projectCards = $$('.work-card');
  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $$('.filter-button').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    grid.classList.toggle('filtered',filter!=='all');
    let count=0;const visible=[];
    projectCards.forEach(card=>{const show=filter==='all'||card.dataset.category.split(' ').includes(filter);card.hidden=!show;if(show){count++;visible.push(card);}});
    $('.work-count').textContent=`${String(count).padStart(2,'0')} ${count===1?'PROJECT':'PROJECTS'}`;
    if(window.gsap){gsap.killTweensOf(projectCards);gsap.set(projectCards,{clearProps:'transform,opacity,visibility'});if(motionEnabled)gsap.fromTo(visible,{y:13,opacity:.4},{y:0,opacity:1,duration:.4,stagger:.05,clearProps:'transform,opacity',ease:'power2.out'});}
    updateReadingPosition();
    dispatchEvent(new Event('resize'));
  }));

  const projects = {
    schedio: {
      title: 'Schedio', label: 'WEB + MOBILE APPLICATION', preview: 'schedio', color: '#ff7900',
      description: 'A scheduling and productivity platform that brings meetings, tasks, notes and availability into a connected workspace, with a Flutter mobile application alongside the web experience.',
      tags: ['Laravel', 'Flutter', 'API integration'],
      scope: ['Meetings and booking flows', 'Tasks, notes and availability', 'Workspace and mobile experiences'],
      approach: 'Bring the everyday tools of a working day into a clear, connected product. Make the journeys between web and mobile feel considered and consistent.',
      url: 'https://schedio.live', urlLabel: 'Visit Schedio',
      disclosure: 'The visuals on this page are redesigned interface studies with sample content. Visit the live product to see its current interface.'
    },
    safequote: {
      title: 'The Safe Quote', label: 'WEBSITE DESIGN & DEVELOPMENT', image: 'assets/safequote-site.jpg', color: '#3160e5',
      description: 'A clean insurance website with a calm visual language, clear coverage information and approachable paths to a quote or conversation.',
      tags: ['Website', 'Responsive UI', 'UX design'],
      scope: ['Brand-led homepage experience', 'Coverage and information pages', 'Contact and quote journeys'],
      approach: 'Give important information space to breathe. Use warm imagery, a restrained palette and clear navigation to make the next step easy to understand.',
      url: 'https://thesafequote.com/', urlLabel: 'Visit the website',
      disclosure: 'This preview is a capture of the live public website.'
    },
    hrms: {
      title: 'BaliTech HRMS', label: 'CUSTOM BUSINESS SOFTWARE', preview: 'hrms', color: '#dfe1e6',
      description: 'An internal HR platform connecting the employee experience with the day-to-day work of HR and management. Its scope spans attendance, recruitment, payroll-related workflows and team communication.',
      tags: ['PHP', 'MariaDB', 'WebSocket services'],
      scope: ['Employee and management portals', 'Attendance, leave and recruitment', 'Payroll workflows and internal chat'],
      approach: 'Shape the software around real operational needs, with focused roles and connected workflows instead of fragmented tools.',
      disclosure: 'This is an illustrative dashboard using fictional sample content. The internal application and its records are not exposed here.'
    },
    frontier: {
      title: 'Frontier Bot', label: 'AI CALLING & VOICE INTEGRATION', preview: 'voice', color: '#111216',
      description: 'An AI calling integration that supports conversations, qualification questions and transfers to a human closer group within a connected dialer workflow.',
      tags: ['AI integration', 'Voice workflows', 'Dialer integration'],
      scope: ['Conversational call handling', 'Qualification workflow', 'Transfer to a human team'],
      approach: 'Connect the automated part of a conversation to a useful next step. Keep the human handoff visible within the wider voice workflow.',
      disclosure: 'The conversation and waveform shown here are a visual simulation. This portfolio does not place calls or connect to a live AI service.'
    },
    school: {
      title: 'School CRM', label: 'MULTI-ROLE SOFTWARE PLATFORM', preview: 'school', color: '#e6eaf3',
      description: 'A school CRM designed around distinct logins and dashboards for the people who use it, including super admins, administrators, teachers, accounts teams, parents and students.',
      tags: ['Role-based dashboards', 'Custom software', 'UI / UX'],
      scope: ['Super admin and administrator access', 'Teacher and accounts dashboards', 'Parent and student experiences'],
      approach: 'Give every role a clear starting point while keeping the wider school experience connected. The portfolio study shows how a calm visual system can work across those views.',
      disclosure: 'The displayed timetable and class content are illustrative design samples, not verified product records or a demonstration of live functionality.'
    }
  };
  const projectDialog = $('#project-dialog');
  const contactDialog = $('#contact-dialog');
  let lastFocused;

  function openDialog(dialog) {
    lastFocused = document.activeElement;
    closeMenu();
    document.body.classList.add('modal-open');
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function closeDialog(dialog) {
    dialog.close();
  }
  $$('dialog').forEach(dialog => {
    $('[data-close-dialog]', dialog).addEventListener('click', () => closeDialog(dialog));
    dialog.addEventListener('click', e => {
      const r = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) closeDialog(dialog);
    });
    dialog.addEventListener('close', () => {
      if (!$$('dialog[open]').length) document.body.classList.remove('modal-open');
      if (lastFocused && lastFocused.isConnected && !lastFocused.closest('[hidden]')) lastFocused.focus({ preventScroll: true });
    });
  });

  function openProject(id) {
    const p = projects[id];
    if (!p) return;
    const art = `<div class="showcase">${window.ConnectivoShowcases ? ConnectivoShowcases.render(id) : ''}</div>`;
    $('#project-dialog-body').innerHTML = `<div class="dialog-project-art">${art}</div><div class="dialog-project-content"><p class="eyebrow">${p.label}</p><h2 id="project-dialog-title">${p.title}</h2><p>${p.description}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div><div class="project-details-grid"><div><h3>The scope</h3><ul>${p.scope.map(s => `<li>${s}</li>`).join('')}</ul></div><div><h3>The approach</h3><p>${p.approach}</p></div></div><div class="dialog-actions">${p.url ? `<a class="button" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.urlLabel} ${icon('up')}</a>` : ''}<button class="button ${p.url ? 'button-outline' : ''}" data-build-similar="${id}">Build something like this ${icon('up')}</button></div><p class="dialog-disclosure">${p.disclosure}</p></div>`;
    openDialog(projectDialog);
    $('[data-build-similar]', projectDialog).addEventListener('click', () => {
      projectDialog.close();
      const service = id === 'safequote' ? 'Website' : id === 'frontier' ? 'AI & automation' : 'Custom software';
      openContact(service);
      $('#project-brief textarea').value = `I'm interested in a project similar to ${p.title}.\n\nHere's what I have in mind: `;
    });
  }
  $$('[data-project-open]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.projectOpen)));

  // Services are real native accordions, keyboard-operable with and without JS.
  $$('.service-item').forEach(detail => detail.addEventListener('toggle', () => {
    if (detail.open) $$('.service-item').filter(d => d !== detail).forEach(d => { d.open = false; });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  // Intentional, local-only illustration of an automation workflow.
  const workflows = {
    inquiry: { input: 'A new website inquiry', inputSub: 'The beginning of a conversation.', middle: 'Find the useful details', middleSub: 'Organize the request into a clear brief.', output: 'Ready for your team', outputSub: 'A clear next step, in the right hands.', complete: 'Demo complete. A clear inquiry brief is ready.' },
    voice: { input: 'A conversation begins', inputSub: 'A caller explains what they need.', middle: 'Understand the request', middleSub: 'Capture context for the next conversation.', output: 'Connect to a person', outputSub: 'A human team takes the next step.', complete: 'Demo complete. The handoff includes the context.' },
    task: { input: 'A new task arrives', inputSub: 'An idea that needs a next step.', middle: 'Organize the work', middleSub: 'Group the task with the right workflow.', output: 'In the right workspace', outputSub: 'Your team has a clear place to begin.', complete: 'Demo complete. The task is ready for review.' }
  };
  let workflowKey = 'inquiry';
  let runId = 0;
  let demoRunning = false;
  const demoButton = $('#run-demo');
  const workflowVisual = $('#workflow-visual');
  const flowNodes = $$('.flow-node');
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  function resetDemo() {
    runId++;
    demoRunning = false;
    demoButton.disabled = false;
    demoButton.innerHTML = `${icon('play')} Run the demo ${icon('arrow')}`;
    flowNodes.forEach(n => n.classList.remove('running', 'done'));
    workflowVisual.classList.remove('running');
    $('.workflow-status').textContent = 'Ready when you are';
    $('.flow-result').textContent = 'Choose a workflow and see how it connects.';
  }
  $$('[data-workflow]').forEach(button => button.addEventListener('click', () => {
    resetDemo();
    workflowKey = button.dataset.workflow;
    const w = workflows[workflowKey];
    $$('[data-workflow]').forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    $('#flow-input').textContent = w.input;
    $('#flow-input-sub').textContent = w.inputSub;
    $('#flow-middle').textContent = w.middle;
    $('#flow-middle-sub').textContent = w.middleSub;
    $('#flow-output').textContent = w.output;
    $('#flow-output-sub').textContent = w.outputSub;
  }));
  demoButton.addEventListener('click', async () => {
    if (demoRunning) return;
    resetDemo();
    demoRunning = true;
    demoButton.disabled = true;
    demoButton.innerHTML = `${icon('spark')} Running demo…`;
    workflowVisual.classList.add('running');
    const token = runId;
    $('.workflow-status').textContent = 'Connecting the steps…';
    for (let i = 0; i < flowNodes.length; i++) {
      if (token !== runId) return;
      flowNodes[i].classList.add('running');
      $('.flow-result').textContent = ['Receiving the request…', 'Finding the useful context…', 'Preparing a clear next step…'][i];
      await delay(motionEnabled ? 750 : 160);
      if (token !== runId) return;
      flowNodes[i].classList.remove('running');
      flowNodes[i].classList.add('done');
    }
    if (token !== runId) return;
    workflowVisual.classList.remove('running');
    $('.workflow-status').textContent = 'All steps connected';
    $('.flow-result').textContent = workflows[workflowKey].complete;
    demoButton.disabled = false;
    demoButton.innerHTML = `${icon('play')} Run it again ${icon('arrow')}`;
    demoRunning = false;
  });

  // A usable email brief, with explicit user review and no pretend form submission.
  const briefForm = $('#project-brief');
  const ready = $('#brief-ready');
  let briefText = '';
  function openContact(service) {
    briefForm.hidden = false;
    ready.hidden = true;
    if (service && [...briefForm.service.options].some(o => o.value === service)) briefForm.service.value = service;
    openDialog(contactDialog);
  }
  $$('[data-contact]').forEach(button => button.addEventListener('click', () => openContact(button.dataset.service)));
  briefForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!briefForm.reportValidity()) return;
    const data = new FormData(briefForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || 'Project inquiry');
    const message = String(data.get('message') || '').trim();
    if (!name || !message) { showToast('Please add your name and a little about the project.'); return; }
    briefText = `Hello Go Connectivo,\n\nI'd like to discuss a ${service.toLowerCase()} project.\n\n${message}\n\nName: ${name}\nEmail: ${email}\nProject type: ${service}`;
    const manualBrief = $('#manual-brief');
    if (manualBrief) manualBrief.value = briefText;
    const url = `mailto:support@goconnectivo.com?subject=${encodeURIComponent(`Project inquiry: ${service}`)}&body=${encodeURIComponent(briefText)}`;
    $('#open-email').href = url;
    briefForm.hidden = true;
    ready.hidden = false;
    $('#open-email').focus({ preventScroll: true });
  });
  $('#edit-brief').addEventListener('click', () => {
    ready.hidden = true;
    briefForm.hidden = false;
    briefForm.elements.name.focus();
  });
  $('#copy-brief').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      showToast('Project brief copied. Paste it into your email.');
    } catch (_) {
      let manual = $('#manual-brief');
      if (!manual) {
        manual = document.createElement('textarea');
        manual.id = 'manual-brief';
        manual.setAttribute('aria-label', 'Your project brief — select and copy');
        manual.rows = 7;
        manual.readOnly = true;
        ready.append(manual);
      }
      manual.value = briefText;
      manual.focus();
      manual.select();
      showToast('Select and copy the brief below.');
    }
  });
  // Expose no private data; useful for future content maintenance only.
  window.ConnectivoPortfolio = Object.freeze({ projects: Object.keys(projects), version: '3.1.0-readable' });
})();
