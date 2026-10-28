/* Original Go Connectivo portfolio artwork. All product data is illustrative. */
(function () {
  'use strict';

  const scriptURL = document.currentScript && document.currentScript.src;
  const assetURL = new URL('.', scriptURL || new URL('assets/showcase.js', document.baseURI));
  const safeQuoteImage = new URL('safequote-site.jpg', assetURL).href;
  const glyphs = {
    grid: '<rect x="3" y="3" width="6" height="6" rx="1.4"/><rect x="13" y="3" width="6" height="6" rx="1.4"/><rect x="3" y="13" width="6" height="6" rx="1.4"/><rect x="13" y="13" width="6" height="6" rx="1.4"/>',
    calendar: '<rect x="3" y="5" width="16" height="15" rx="3"/><path d="M7 2v6m8-6v6M3 11h16m-11 4h2m3 0h2"/>',
    check: '<path d="m5 11 4 4 8-9"/>',
    clock: '<circle cx="11" cy="11" r="8"/><path d="M11 6v5l3 2"/>',
    people: '<circle cx="8" cy="7" r="3"/><path d="M2 19v-2a6 6 0 0 1 12 0v2m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 4v2"/>',
    chart: '<path d="M4 3v16h16M8 15v-4m5 4V7m5 8v-6"/>',
    settings: '<path d="M3 6h16M3 16h16"/><circle cx="8" cy="6" r="2.5"/><circle cx="14" cy="16" r="2.5"/>',
    arrow: '<path d="M4 11h14m-6-6 6 6-6 6"/>',
    chevron: '<path d="m8 6 5 5-5 5"/>',
    book: '<path d="M11 5C8 3 5 3 2 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
    mail: '<rect x="2" y="4" width="18" height="14" rx="3"/><path d="m3 6 8 6 8-6"/>',
    spark: '<path d="m11 2 2.5 6.5L20 11l-6.5 2.5L11 20l-2.5-6.5L2 11l6.5-2.5L11 2Z"/>',
    mic: '<rect x="8" y="2" width="6" height="12" rx="3"/><path d="M5 9v2a6 6 0 0 0 12 0V9m-6 8v4m-4 0h8"/>',
    document: '<path d="M13 2H5a2 2 0 0 0-2 2v16h16V8l-6-6Zm0 0v6h6M7 12h8m-8 4h5"/>',
    shield: '<path d="m11 2 8 3v6c0 5-8 9-8 9S3 16 3 11V5l8-3Z"/><path d="m7 11 3 3 5-6"/>'
  };

  function icon(name, extraClass) {
    return '<svg class="sc-icon' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (glyphs[name] || glyphs.grid) + '</svg>';
  }

  const study = '<div class="sc-caption"><span>INTERFACE STUDY · SAMPLE DATA</span><span>GO CONNECTIVO ↗</span></div>';
  function topLine(brand, detail, mark) {
    return '<div class="sc-topline"><span class="sc-brand">' + (mark ? icon(mark) : '') + brand + '</span><span class="sc-edition">' + detail + '</span></div>';
  }
  function rail(names, active) {
    return '<div class="sc-rail" aria-hidden="true"><span class="sc-rail-logo">C<span></span></span>' + names.map((name, index) => '<span class="sc-rail-item' + (index === (active || 0) ? ' sc-rail-active' : '') + '">' + icon(name) + '</span>').join('') + '<span class="sc-rail-bottom">' + icon('settings') + '</span></div>';
  }
  function appBar(brand, descriptor, dark) {
    return '<div class="sc-app-bar' + (dark ? ' sc-app-bar-dark' : '') + '"><span class="sc-app-brand">' + brand + '</span><span class="sc-app-descriptor">' + descriptor + '</span><span class="sc-app-avatar">C</span></div>';
  }

  function schedio() {
    return '<div class="sc-art sc-schedio" role="img" aria-label="Schedio desktop and mobile interface study, using sample scheduling data">' + topLine('schedio', 'WEB + MOBILE', 'calendar') +
      '<div class="sc-schedio-device sc-device">' + appBar('SCHEDIO', 'YOUR CONNECTED WORKSPACE', true) +
        '<div class="sc-app-body">' + rail(['grid', 'calendar', 'document', 'people'], 1) +
          '<div class="sc-schedio-main"><div class="sc-workspace-title"><span class="sc-overline">A LITTLE MORE FOCUS</span><strong>Your week, organized.</strong></div>' +
            '<div class="sc-calendar-toolbar"><span>June <b>12–14</b></span><span class="sc-view-pill">Week view</span></div>' +
            '<div class="sc-days"><span>MONDAY <b>12</b></span><span class="sc-day-current">TUESDAY <b>13</b></span><span>WEDNESDAY <b>14</b></span></div>' +
            '<div class="sc-calendar-grid"><div class="sc-calendar-column"></div><div class="sc-calendar-column"></div><div class="sc-calendar-column"></div>' +
              '<div class="sc-event sc-event-strong"><span>09:00</span><strong>Design<br>review</strong><small>Studio workspace</small></div>' +
              '<div class="sc-event sc-event-black"><span>10:30</span><strong>Product<br>planning</strong><small>Bring the big ideas.</small></div>' +
              '<div class="sc-event sc-event-outline"><span>11:30</span><strong>Team<br>check-in</strong><small>Wednesday</small></div>' +
              '<div class="sc-calendar-now"><i></i></div></div>' +
          '</div></div></div>' +
      '<div class="sc-phone"><div class="sc-phone-island"></div><div class="sc-phone-status"><span>9:41</span><span>•••</span></div><div class="sc-phone-content"><span class="sc-phone-logo">s<span>↗</span></span><strong class="sc-phone-title">Today.</strong><span class="sc-phone-date">WED, JUN 14</span><div class="sc-phone-meeting"><span>11:30 — 12:00</span><strong>Product<br>sync</strong><i>' + icon('arrow') + '</i></div><span class="sc-phone-label">YOUR FOCUS</span><div class="sc-phone-task"><i>' + icon('check') + '</i><span>Plan the day</span></div><div class="sc-phone-task"><i></i><span>Review ideas</span></div><div class="sc-phone-nav">' + icon('grid') + icon('calendar') + icon('people') + '</div></div><div class="sc-phone-home"></div></div>' + study + '</div>';
  }

  function safequote() {
    return '<div class="sc-art sc-safequote" role="img" aria-label="The Safe Quote live public homepage displayed in a front-facing browser">' + topLine('THE SAFE QUOTE', 'WEBSITE / BRAND EXPERIENCE', 'shield') +
      '<div class="sc-safe-browser"><div class="sc-browser-chrome"><span class="sc-browser-dots"><i></i><i></i><i></i></span><span class="sc-address">' + icon('shield') + ' thesafequote.com</span><span class="sc-browser-menu">•••</span></div><div class="sc-safe-image"><img src="' + safeQuoteImage + '" alt="The Safe Quote public homepage" width="1363" height="936" loading="lazy" decoding="async"></div></div>' +
      '<div class="sc-caption"><span>LIVE WEBSITE CAPTURE</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function hrms() {
    const teams = [['D', 'Design team', 'People & projects'], ['E', 'Engineering', 'Product & systems'], ['O', 'Operations', 'Day-to-day work']];
    return '<div class="sc-art sc-hrms" role="img" aria-label="BaliTech HRMS interface study with illustrative team groups and activity">' + topLine('BaliTech <span>HRMS</span>', 'PEOPLE. PROCESSES. CONNECTED.', 'people') +
      '<div class="sc-hr-device sc-device">' + appBar('BALI / PEOPLE', 'DEMO WORKSPACE', true) +
        '<div class="sc-app-body">' + rail(['grid', 'people', 'clock', 'document'], 1) +
          '<div class="sc-hr-main"><div class="sc-workspace-title"><span class="sc-overline">THE PEOPLE WORKSPACE</span><strong>Everything, in one place.</strong></div>' +
            '<div class="sc-product-tabs"><span class="sc-tab-active">People</span><span>Attendance</span><span>Leave</span><span>Payroll</span></div>' +
            '<div class="sc-hr-grid"><div class="sc-team-panel"><div class="sc-panel-title"><strong>Your teams</strong><span>DEMO</span></div>' + teams.map((team, i) => '<div class="sc-team-row"><span class="sc-team-avatar sc-team-avatar-' + i + '">' + team[0] + '</span><div><strong>' + team[1] + '</strong><small>' + team[2] + '</small></div><span class="sc-row-arrow">↗</span></div>').join('') + '</div>' +
              '<div class="sc-activity-panel"><span class="sc-overline">TEAM ACTIVITY</span><strong>A clear<br>view ahead.</strong><div class="sc-activity-bars"><i style="--sc-h:38%"></i><i style="--sc-h:62%"></i><i style="--sc-h:48%"></i><i style="--sc-h:84%"></i><i style="--sc-h:100%"></i><i style="--sc-h:66%"></i></div><span class="sc-sample-week">ILLUSTRATIVE WEEK</span></div></div>' +
            '<div class="sc-review-strip"><span>' + icon('document') + '<strong>Review queue</strong></span><span>Leave request <i>↗</i></span><span>Schedule update <i>↗</i></span></div>' +
          '</div></div></div>' + study + '</div>';
  }

  function frontier() {
    const bars = [10, 18, 28, 44, 29, 61, 82, 53, 92, 64, 41, 75, 100, 73, 48, 88, 58, 96, 66, 39, 78, 57, 33, 63, 43, 29, 45, 25, 17, 9];
    return '<div class="sc-art sc-frontier" role="img" aria-label="Frontier Bot AI voice console study with simulated transcript and human handoff; no live calls">' + topLine('FRONTIER', 'AI VOICE / HUMAN CONNECTION', 'mic') +
      '<div class="sc-voice-device sc-device"><div class="sc-voice-bar"><span>' + icon('spark') + '<strong>Voice workspace</strong></span><span class="sc-simulated"><i></i> SIMULATION</span></div>' +
        '<div class="sc-voice-wave"><span class="sc-wave-label">A MORE HELPFUL FIRST HELLO</span><div class="sc-waveform" aria-hidden="true">' + bars.map(h => '<i style="--sc-h:' + h + '%"></i>').join('') + '</div><span class="sc-wave-baseline"></span></div>' +
        '<div class="sc-voice-lower"><div class="sc-transcript"><span class="sc-overline">ASSISTANT</span><strong>“How can I<br>help you today?”</strong><div class="sc-visitor-line"><span>VISITOR</span><p>I’d like to speak<br>with your team.</p></div></div>' +
          '<div class="sc-handoff"><span class="sc-overline">THE NEXT STEP</span><div class="sc-flow-step"><i>' + icon('check') + '</i><span>Understand</span></div><div class="sc-flow-step"><i>' + icon('check') + '</i><span>Qualify</span></div><div class="sc-flow-step sc-flow-current"><i>' + icon('arrow') + '</i><strong>Human handoff</strong></div><span class="sc-handoff-note">AI + YOUR PEOPLE</span></div></div></div>' + study + '</div>';
  }

  function school() {
    const lessons = [['09:00', 'Mathematics', 'Grade 7 · Room A'], ['10:00', 'Creative studies', 'Grade 8 · Studio'], ['11:00', 'Science lab', 'Grade 7 · Lab A']];
    return '<div class="sc-art sc-school" role="img" aria-label="School CRM interface study with sample timetable and administrator, teacher, parent and student roles">' + topLine('CAMPUS / SCHOOL CRM', 'ONE SCHOOL. EVERY CONNECTION.', 'book') +
      '<div class="sc-school-device sc-device">' + appBar('CAMPUS', 'SCHOOL WORKSPACE', false) +
        '<div class="sc-school-main"><div class="sc-school-title"><div class="sc-workspace-title"><span class="sc-overline">A SHARED VIEW</span><strong>A clearer school day.</strong></div><span class="sc-school-badge">' + icon('shield') + ' ADMIN</span></div>' +
          '<div class="sc-role-tabs"><span class="sc-role-selected">Administrator</span><span>Teacher</span><span>Parent</span><span>Student</span></div>' +
          '<div class="sc-school-grid"><div class="sc-timetable"><div class="sc-panel-title"><strong>Today’s timetable</strong><span>DEMO</span></div>' + lessons.map((lesson, i) => '<div class="sc-lesson"><span class="sc-lesson-time">' + lesson[0] + '</span><span class="sc-lesson-icon sc-lesson-icon-' + i + '">' + icon(i === 0 ? 'chart' : i === 1 ? 'spark' : 'book') + '</span><div><strong>' + lesson[1] + '</strong><small>' + lesson[2] + '</small></div></div>').join('') + '</div>' +
            '<div class="sc-roles-panel"><span class="sc-overline">CONNECTED BY DESIGN</span><strong>One school.<br>Every role.</strong><div class="sc-role-avatars"><i>A</i><i>T</i><i>P</i><i>S</i></div><span class="sc-role-note">Updates that reach<br>the right people.</span></div></div>' +
        '</div></div>' + study + '</div>';
  }

  const renderers = { schedio: schedio, safequote: safequote, hrms: hrms, frontier: frontier, school: school };
  function render(type) { return renderers[type] ? renderers[type]() : ''; }
  function mount(root) {
    root = root || document;
    const targets = Array.from(root.querySelectorAll('.showcase[data-showcase]'));
    if (root.matches && root.matches('.showcase[data-showcase]')) targets.unshift(root);
    targets.forEach(function (element) {
      const type = element.getAttribute('data-showcase');
      if (!renderers[type]) return;
      element.innerHTML = render(type);
      element.setAttribute('data-showcase-ready', 'true');
    });
  }
  window.ConnectivoShowcases = { render: render, mount: mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(); }, { once: true });
  else mount();
}());
