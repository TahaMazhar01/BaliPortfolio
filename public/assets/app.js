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

  function updateReadingPosition() {
    scrollTick = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    const p = range > 0 ? Math.max(0, Math.min(1,scrollY/range)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${p})`;
    if(rail && grid && !grid.classList.contains('filtered')) {
      const box = rail.getBoundingClientRect();
      const travel = Math.max(0, Math.min(box.height,innerHeight*.5-box.top));
      railLine.style.transform = `scaleY(${box.height?travel/box.height:0})`;
      railMarker.style.transform = `translateY(${travel}px) rotate(${motionEnabled?travel/Math.max(box.height,1)*1800:0}deg)`;
    }
  }
  function onScroll() { if(!scrollTick){scrollTick=true;requestAnimationFrame(updateReadingPosition);} }
  if (progressBar || rail) {
    addEventListener('scroll',onScroll,{passive:true});
    addEventListener('resize',onScroll,{passive:true});
    updateReadingPosition();
  }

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
    pettycash: {
      title: 'Petty Cash', label: 'CENTRALIZED EXPENSE MANAGEMENT', preview: 'pettycash', color: '#6d28d9',
      description: 'Petty Cash is a centralized expense management solution that gives businesses greater control over daily spending, staff advances, and reimbursements across multiple offices.',
      tags: ['Web, Mobile & Desktop', 'Role-based Access', 'Multi-Office Finance'],
      scope: ['Digital receipt uploads & cash/card payment records', 'Automatic tracking of allocated funds, expenditure & balances', 'Role-based dashboards, transaction histories, alerts & reports'],
      approach: 'Streamline expense submissions, approvals, and multi-office financial oversight across web, mobile, and desktop so finance teams reduce administrative effort and maintain consistent control over operational spending.',
      disclosure: 'These views feature captures of our live Petty Cash product across dark financial overview and light multi-office user management modes.'
    },
    schedio: {
      title: 'Schedio', label: 'INTELLIGENT SCHEDULING & CRM', preview: 'schedio', color: '#ff7900',
      description: 'Schedio is an intelligent scheduling and business management platform that brings meetings, appointments, client pipelines, and team collaboration into one seamless workspace.',
      tags: ['Smart Scheduling', 'Client Pipelines', 'Web & Mobile Sync'],
      scope: ['Business Development Pipeline with Kanban and Spreadsheet views', 'Executive Calendar Workspace, automated reminders & public booking links', 'Real-time Web and Mobile synchronization across deal stages & meetings'],
      approach: 'With smart scheduling, automated reminders, and real time synchronization across web and mobile, Schedio simplifies daily operations, enhances productivity, and strengthens client relationships.',
      url: 'https://schedio.live', urlLabel: 'Visit Schedio',
      disclosure: 'These views feature live captures from the Schedio Web CRM pipeline, calendar workspace, and mobile companion app.'
    },
    safequote: {
      title: 'The Safe Quote', label: 'WEBSITE & LEAD WORKSPACE', image: 'assets/safequote-site.jpg', color: '#3160e5',
      description: 'A warm, conversion-focused final expense insurance website paired with a custom Form Builder and lead management workspace.',
      tags: ['Website', 'Form Builder CMS', 'Leads & Blog Admin'],
      scope: ['Brand-led editorial homepage & quote paths', 'Values-driven Why Choose Us & coverage pages', 'Versioned Form Builder (8/30 fields), live preview & lead/blog workspace'],
      approach: 'Give important family coverage decisions space to breathe through calm imagery and clear hierarchy, while empowering internal teams with a published versioned form builder and real-time lead workspace.',
      url: 'https://thesafequote.com/', urlLabel: 'Visit the website',
      disclosure: 'These previews show captures from the live public website and custom admin workspace.'
    },
    hrms: {
      title: 'People Operations HRMS', label: 'WORKFORCE MANAGEMENT PLATFORM', preview: 'hrms', color: '#0b0f18',
      description: 'HRMS is a comprehensive workforce management platform that centralizes recruitment, reception, interviews, training and employee administration across multiple branches.',
      tags: ['Multi-Branch Suite', 'Biometric & Payroll', 'QA, Dialer & Chat'],
      scope: ['Recruitment, reception, interviews, training & employee administration', 'Biometric/remote attendance, leave, payroll, advances, payslips, bank exports & petty cash', 'Self-service portals, reporting hierarchies, daily reports, timesheets, QA & dialer reporting', 'Built-in chat, internal mail, calling, departmental service requests, policy access & integrations'],
      approach: 'Connect workforce and financial operations inside one cohesive enterprise portal suite — pairing a dark Command Center across 12 portals with a daily Employee Self-Service hub for biometric shifts, dialer launches, and team approvals.',
      disclosure: 'These views feature captures of the live HRMS application across the Executive Command Center and Employee Self-Service portal.'
    },
    blachecker: {
      title: 'BLA Checker', label: 'ENTERPRISE DNC COMPLIANCE & LEAD VERIFICATION', preview: 'blachecker', color: '#070d0a',
      description: 'Enterprise-grade platform featuring automated bulk lead verification, high-speed DNC database matching, duplicate detection, and BLA API integration.',
      tags: ['BLA API Integration', 'DNC Scrubbing Engine', 'Bulk CSV/Excel Exports'],
      scope: ['Multi-stage scrubbing engine with automatic DNC synchronization', 'Real-time processing insights across 14M+ leads & 10M+ DNC records', 'Role-based access control, centralized DNC management, audit logs & configurable API processing'],
      approach: 'Engineered to process high-volume lead datasets with deterministic deduplication and automated DNC compliance checks, lowering external API verification costs while improving data accuracy.',
      disclosure: 'This view features the live BLA Checker Compliance Dashboard displaying active verification volume and suppression breakdown.'
    },
    voip: {
      title: 'VoIP Portal', label: 'TELECOM EXPENSE & REPORTING MANAGEMENT', preview: 'voip', color: '#161326',
      description: 'Developed a comprehensive VoIP Expense Management Platform featuring shift-based dialer and vendor spend tracking with half-hourly and hourly reporting intervals.',
      tags: ['PostgreSQL', 'Half-Hourly Reporting', 'RBAC & Audit Trails'],
      scope: ['Real-time cost calculations, campaign-wise analytics & cumulative spend monitoring', 'Interactive financial dashboards with advanced date-range filtering & CSV exports', 'Role-based access control, detailed audit trails, historical data management & report restoration'],
      approach: 'Designed with timezone-aware reporting, transactional data handling, and secure PostgreSQL storage to ensure accurate financial tracking and operational transparency.',
      disclosure: 'These views feature live captures of the VoIP Portal Operations Overview dashboard and connected operations workspace gateway.'
    },
    qadesk: {
      title: 'Quality Assurance', label: 'ENTERPRISE QA MANAGEMENT SYSTEM', preview: 'qadesk', color: '#0b0f17',
      description: 'Developed a centralized Quality Assurance Management System to streamline employee performance evaluations, quality monitoring, and operational workflows.',
      tags: ['Structured Scorecards', 'Call Monitoring', 'Performance Analytics'],
      scope: ['Structured QA assessments, scorecard-based evaluations & feedback management', 'Centralized reporting, performance analytics & full evaluation history', 'Dialer transfer metrics, flagged call review & QA-to-management coordination'],
      approach: 'Built to improve evaluation consistency, accountability, and overall operational efficiency across BPO quality teams and leadership.',
      disclosure: 'These views feature live captures from Enterprise QA Desk across the Manager Dashboard and QA login portal.'
    },
    leadflow: {
      title: 'LeadFlow CRM', label: 'DIALER, SALES & LEAD MANAGEMENT CRM', preview: 'leadflow', color: '#11182c',
      description: 'Enterprise LeadFlow CRM built for high-volume sales and dialer teams, centralizing campaign routing, lead assignments, real-time dialer sales tracking, and reCAPTCHA-protected agent access.',
      tags: ['Lead Assignment', 'Dialer & Sales Tracking', 'Role-Based CRM'],
      scope: ['Secure CRM gateway with username authentication & reCAPTCHA protection', 'Manager Dashboard tracking dialer searches, transfer calls & daily sales pipeline', 'Agent-wise sales comparisons, campaign allocation & assigned call workflows'],
      approach: 'Give supervisors and sales teams one unified CRM workspace to assign leads, monitor transfer calls across Medicare campaigns, and track accepted, flagged, or pending sales in real time.',
      disclosure: 'These views feature live captures from LeadFlow CRM across the Manager Dashboard and secure Go Connectivo CRM sign-in gateway.'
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
      const service = id === 'safequote' ? 'Website' : 'Custom software';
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
