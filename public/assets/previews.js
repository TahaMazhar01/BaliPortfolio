(function () {
  'use strict';

  const paths = {
    grid: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="13" y="3" width="6" height="6" rx="1.5"/><rect x="3" y="13" width="6" height="6" rx="1.5"/><rect x="13" y="13" width="6" height="6" rx="1.5"/>',
    calendar: '<rect x="3" y="5" width="16" height="15" rx="3"/><path d="M7 2v6m8-6v6M3 11h16m-11 4h2m3 0h2"/>',
    people: '<circle cx="9" cy="7" r="3"/><path d="M3 19v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2"/>',
    clock: '<circle cx="11" cy="11" r="8"/><path d="M11 6v5l3 2"/>',
    chart: '<path d="M4 3v16h16M8 15v-4m5 4V7m5 8v-6"/>',
    settings: '<path d="M4 6h14M4 16h14"/><circle cx="9" cy="6" r="2.5"/><circle cx="14" cy="16" r="2.5"/>',
    arrow: '<path d="M5 11h12m-5-5 5 5-5 5"/>',
    check: '<path d="m5 11 4 4 8-9"/>',
    book: '<path d="M11 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
    document: '<path d="M13 2H5a2 2 0 0 0-2 2v16h16V8l-6-6Zm0 0v6h6M7 12h8m-8 4h5"/>',
    phone: '<path d="M7 3 4 4C0 6 6 19 15 20l3-3-4-4-2 2c-3-1-5-3-6-6l2-2-1-4Z"/>',
    spark: '<path d="m11 2 2.5 6.5L20 11l-6.5 2.5L11 20l-2.5-6.5L2 11l6.5-2.5L11 2Z"/>',
    mail: '<rect x="2" y="4" width="18" height="14" rx="3"/><path d="m3 6 8 6 8-6"/>',
    chevron: '<path d="m8 7 4 4-4 4"/>',
    headphones: '<path d="M3 13v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="11" width="4" height="8" rx="2"/><rect x="16" y="11" width="4" height="8" rx="2"/>',
    folder: '<path d="M2 7V4h7l3 3h8v12H2V7Z"/>',
    shield: '<path d="m11 2 8 3v6c0 5-8 9-8 9S3 16 3 11V5l8-3Z"/><path d="m7 11 3 3 5-6"/>'
  };
  const icon = (name) => '<svg class="pv-icon" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.grid) + '</svg>';
  const label = '<span class="pv-preview-label"><span class="pv-label-dot"></span> INTERFACE PREVIEW</span>';
  const sidebar = (brand, mark, items, theme) => '<aside class="pv-sidebar"><div class="pv-brand"><span class="pv-brand-mark">' + icon(mark) + '</span><span>' + brand + '</span></div><div class="pv-workspace"><span class="pv-workspace-icon">C</span><div>Studio workspace<small>Demo workspace</small></div></div><div class="pv-nav-label">WORKSPACE</div><div class="pv-nav">' + items.map((item, index) => '<div class="pv-nav-item' + (index === 0 ? ' pv-active' : '') + '">' + icon(item[1]) + '<span>' + item[0] + '</span>' + (index === 0 ? '<i class="pv-nav-dot"></i>' : '') + '</div>').join('') + '</div><div class="pv-sidebar-bottom">' + icon('settings') + '<span>Workspace settings</span></div><div class="pv-account"><span class="pv-avatar pv-avatar-neutral">C</span><div>Creative team<small>Demo account</small></div></div></aside>';
  const stat = (caption, value, detail, kind) => '<div class="pv-stat"><div class="pv-stat-caption">' + caption + '<span class="pv-stat-icon">' + icon(kind || 'chart') + '</span></div><div class="pv-stat-value">' + value + '<span>' + detail + '</span></div></div>';
  const topbar = (crumb) => '<div class="pv-topbar"><span>' + crumb + '</span>' + label + '</div>';

  function schedio() {
    return '<div class="pv-ui pv-schedio" role="img" aria-label="Schedio scheduling interface concept with illustrative meeting data">' + sidebar('schedio', 'calendar', [['Calendar', 'calendar'], ['Bookings', 'document'], ['Availability', 'clock'], ['Contacts', 'people']]) + '<div class="pv-content">' + topbar('Workspace <span class="pv-crumb-slash">/</span> Calendar') + '<div class="pv-main"><div class="pv-title-row"><div><span class="pv-eyebrow">MAKE ROOM FOR GOOD WORK</span><h3 class="pv-title">Your week, in sync.</h3></div><span class="pv-chip pv-chip-white">June <span class="pv-mini-arrow">↗</span></span></div><div class="pv-stats pv-stats-three">' + stat('Scheduled', '12', 'this week', 'calendar') + stat('Available', '08', 'open slots', 'clock') + stat('Meeting time', '6h', 'planned', 'people') + '</div><div class="pv-calendar"><div class="pv-calendar-toolbar"><span class="pv-panel-title">Weekly schedule</span><span class="pv-view-label">Week view <span>⌄</span></span></div><div class="pv-calendar-days"><span></span><span>MON <b>12</b></span><span>TUE <b>13</b></span><span class="pv-current-day">WED <b>14</b></span><span>THU <b>15</b></span><span>FRI <b>16</b></span></div><div class="pv-calendar-body"><div class="pv-time-labels"><span>09:00</span><span>11:00</span><span>13:00</span></div><div class="pv-calendar-grid"><div class="pv-event pv-event-orange" style="--pv-col:0;--pv-top:5%;--pv-height:43%"><b>Product<br>review</b><span>09:00 – 10:00</span></div><div class="pv-event pv-event-lilac" style="--pv-col:1;--pv-top:47%;--pv-height:43%"><b>Discovery<br>call</b><span>11:00 – 12:00</span></div><div class="pv-event pv-event-green" style="--pv-col:2;--pv-top:5%;--pv-height:43%"><b>Team<br>check-in</b><span>09:00 – 10:00</span></div><div class="pv-event pv-event-lilac" style="--pv-col:3;--pv-top:27%;--pv-height:43%"><b>Design<br>session</b><span>10:00 – 11:00</span></div><div class="pv-event pv-event-orange" style="--pv-col:4;--pv-top:50%;--pv-height:43%"><b>Project<br>handoff</b><span>11:00 – 12:00</span></div><div class="pv-now-line"><i></i></div></div></div></div><div class="pv-demo-note">Sample schedule · illustrative data</div></div></div></div>';
  }

  function hrms() {
    const people = [['01', 'Design', 'Present', 'green'], ['02', 'Engineering', 'Remote', 'lilac'], ['03', 'Operations', 'Present', 'green'], ['04', 'Support', 'On leave', 'orange']];
    return '<div class="pv-ui pv-hrms" role="img" aria-label="People Operations HRMS interface concept with a fictional team directory and demo values">' + sidebar('people.', 'people', [['Overview', 'grid'], ['People', 'people'], ['Attendance', 'clock'], ['Leave', 'calendar'], ['Payroll', 'document']]) + '<div class="pv-content">' + topbar('People Operations HRMS <span class="pv-crumb-slash">/</span> Overview') + '<div class="pv-main"><div class="pv-title-row"><div><span class="pv-eyebrow">A WORKSPACE FOR YOUR PEOPLE</span><h3 class="pv-title">People, at a glance.</h3></div><span class="pv-chip pv-chip-green">' + icon('shield') + ' Admin view</span></div><div class="pv-stats pv-stats-three">' + stat('Demo team', '24', 'people', 'people') + stat('Attendance', '21', 'present', 'clock') + stat('Leave requests', '03', 'to review', 'calendar') + '</div><div class="pv-hr-grid"><div class="pv-directory"><div class="pv-panel-heading"><span class="pv-panel-title">Team directory</span><span class="pv-text-link">View team ↗</span></div><div class="pv-directory-head"><span>TEAM MEMBER</span><span>STATUS</span></div>' + people.map(person => '<div class="pv-person-row"><span class="pv-avatar pv-avatar-' + person[3] + '">' + person[0] + '</span><div class="pv-person-name">Team member ' + person[0] + '<small>' + person[1] + '</small></div><span class="pv-status pv-status-' + person[3] + '"><i></i>' + person[2] + '</span></div>').join('') + '</div><div class="pv-hr-aside"><div class="pv-attendance"><span class="pv-panel-title">Today’s check-in</span><div class="pv-ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="31" fill="none" stroke="#e6ece7" stroke-width="7"/><circle cx="40" cy="40" r="31" fill="none" stroke="#8ebba8" stroke-width="7" stroke-linecap="round" stroke-dasharray="170 195" transform="rotate(-90 40 40)"/></svg><div><b>21<span>/24</span></b><small>DEMO TEAM</small></div></div><span class="pv-ring-caption"><i></i> Checked in</span></div><div class="pv-leave-note"><span class="pv-leave-icon">' + icon('calendar') + '</span><div>Plan the week<small>Team availability in one place.</small></div></div></div></div><div class="pv-demo-note">Fictional team · all values shown are demo data</div></div></div></div>';
  }

  function voice() {
    const wave = [12, 20, 31, 22, 44, 61, 36, 75, 52, 89, 67, 43, 79, 100, 70, 46, 83, 57, 96, 63, 42, 78, 56, 33, 62, 45, 28, 41, 24, 16];
    return '<div class="pv-ui pv-voice" role="img" aria-label="AI voice workspace interface concept. The conversation and call status are a simulated demonstration">' + sidebar('connectivo', 'headphones', [['Workspace', 'grid'], ['Conversations', 'phone'], ['Workflows', 'folder'], ['Insights', 'chart']]) + '<div class="pv-content">' + topbar('Voice workspace <span class="pv-crumb-slash">/</span> Conversation') + '<div class="pv-main"><div class="pv-title-row"><div><span class="pv-eyebrow">A MORE CONNECTED CONVERSATION</span><h3 class="pv-title">Listen. Understand. Connect.</h3></div></div><div class="pv-voice-grid"><div class="pv-conversation"><div class="pv-conversation-head"><span class="pv-agent-avatar">' + icon('spark') + '</span><div><b>Voice assistant</b><small>Simulated conversation</small></div><span class="pv-simulation-tag">DEMO</span></div><div class="pv-wave-display"><div class="pv-wave">' + wave.map((h, i) => '<i style="--pv-wave-height:' + h + '%;--pv-wave-delay:' + (i * 0.06).toFixed(2) + 's"></i>').join('') + '</div><span>Conversation preview</span></div><div class="pv-transcript"><span class="pv-transcript-label">ASSISTANT</span><p>How can I help you today?</p><div class="pv-customer-line"><span class="pv-transcript-label">VISITOR</span><p>I’d like to speak with your team.</p></div><div class="pv-transcript-reply">' + icon('check') + '<span>I can help connect you.</span></div></div></div><div class="pv-workflow"><div class="pv-panel-heading"><span class="pv-panel-title">Conversation flow</span></div><div class="pv-workflow-step"><span class="pv-step-icon">' + icon('check') + '</span><div><b>Welcome</b><small>A helpful first response</small></div></div><div class="pv-workflow-step"><span class="pv-step-icon">' + icon('check') + '</span><div><b>Understand</b><small>Identify the request</small></div></div><div class="pv-workflow-step"><span class="pv-step-icon">' + icon('check') + '</span><div><b>Qualification</b><small>Collect relevant details</small></div></div><div class="pv-workflow-step pv-workflow-current"><span class="pv-step-icon">' + icon('arrow') + '</span><div><b>Human handoff</b><small>Connect to the right team</small></div></div><div class="pv-handoff-note">' + icon('people') + '<span>AI + your people.<br><b>Working together.</b></span></div></div></div><div class="pv-demo-note">Simulated workflow · no live call or customer data</div></div></div></div>';
  }

  const renderers = { schedio, hrms, voice };
  window.ConnectivoPreviews = {
    render: function (type) { return renderers[type] ? renderers[type]() : ''; }
  };

  function mountPreviews() {
    document.querySelectorAll('[data-preview]').forEach(function (element) {
      const type = element.getAttribute('data-preview');
      if (renderers[type]) element.innerHTML = renderers[type]();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountPreviews, { once: true });
  else mountPreviews();
}());
