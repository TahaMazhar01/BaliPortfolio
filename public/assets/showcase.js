/* Original Go Connectivo portfolio artwork. All product data is illustrative. */
(function () {
  'use strict';

  const scriptURL = document.currentScript && document.currentScript.src;
  const assetURL = new URL('.', scriptURL || new URL('assets/showcase.js', document.baseURI));
  const safeQuoteImage = new URL('safequote-site.jpg', assetURL).href;
  const safeQuoteWhyImage = new URL('safequote-why.jpg', assetURL).href;
  const safeQuoteAdminImage = new URL('safequote-admin.jpg', assetURL).href;
  const hrmsDashboardImage = new URL('hrms-dashboard.jpg', assetURL).href;
  const hrmsCommandImage = new URL('hrms-command.jpg', assetURL).href;
  const schedioPipelineImage = new URL('schedio-pipeline.jpg', assetURL).href;
  const schedioOverviewImage = new URL('schedio-overview.jpg', assetURL).href;
  const schedioMobileImage = new URL('schedio-mobile.jpg', assetURL).href;
  const blaCheckerImage = new URL('bla-checker-dashboard.jpg', assetURL).href;
  const pettyOverviewImage = new URL('petty-cash-overview.jpg', assetURL).href;
  const pettyUsersImage = new URL('petty-cash-users.jpg', assetURL).href;
  const voipDashboardImage = new URL('voip-dashboard.jpg', assetURL).href;
  const qaDashboardImage = new URL('qa-dashboard.jpg', assetURL).href;
  const leadflowDashboardImage = new URL('crm/dashboard.webp', assetURL).href;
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
    phone: '<path d="M7 3 4 4C0 6 6 19 15 20l3-3-4-4-2 2c-3-1-5-3-6-6l2-2-1-4Z"/>',
    document: '<path d="M13 2H5a2 2 0 0 0-2 2v16h16V8l-6-6Zm0 0v6h6M7 12h8m-8 4h5"/>',
    shield: '<path d="m11 2 8 3v6c0 5-8 9-8 9S3 16 3 11V5l8-3Z"/><path d="m7 11 3 3 5-6"/>',
    wallet: '<rect x="2" y="5" width="18" height="12" rx="2.5"/><path d="M14 9.5h6v3h-6a1.5 1.5 0 0 1 0-3Z"/>'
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
    return '<div class="sc-art sc-schedio" role="img" aria-label="Schedio intelligent scheduling web workspace and mobile app">' + topLine('schedio', 'WEB + MOBILE WORKSPACE', 'calendar') +
      '<div class="sc-schedio-stage">' +
        '<div class="sc-schedio-browser">' +
          '<div class="sc-schedio-chrome"><span class="sc-browser-dots"><i></i><i></i><i></i></span><span class="sc-schedio-url">schedio.live</span><span class="sc-browser-menu">•••</span></div>' +
          '<div class="sc-schedio-shot"><img src="' + schedioPipelineImage + '" alt="Schedio Business Development Pipeline Kanban board across Discovery, Scheduled, Onboarding, and Won stages" width="1024" height="485" loading="eager" decoding="async"></div>' +
        '</div>' +
        '<div class="sc-phone sc-phone-live">' +
          '<div class="sc-phone-screen"><img src="' + schedioMobileImage + '" alt="Schedio mobile app showing real-time Deal Pipeline and client stage shifting" width="448" height="1024" loading="eager" decoding="async"></div>' +
        '</div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE WEB &amp; MOBILE PLATFORM · SCHEDIO</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function safequote() {
    return '<div class="sc-art sc-safequote" role="img" aria-label="The Safe Quote live website homepage, Why Choose Us experience, and Form Builder admin workspace">' + topLine('THE SAFE QUOTE', 'WEBSITE &amp; LEAD WORKSPACE', 'shield') +
      '<div class="sc-safe-stage">' +
        '<div class="sc-safe-browser"><div class="sc-browser-chrome"><span class="sc-browser-dots"><i></i><i></i><i></i></span><span class="sc-address">' + icon('shield') + ' thesafequote.com</span><span class="sc-browser-menu">•••</span></div><div class="sc-safe-image"><img src="' + safeQuoteImage + '" alt="The Safe Quote public homepage hero" width="1024" height="550" loading="eager" decoding="async"></div></div>' +
        '<div class="sc-safe-stack">' +
          '<figure class="sc-safe-subcard"><img src="' + safeQuoteWhyImage + '" alt="The Safe Quote Why Choose Us brand section with vision, mission, and promise" width="1024" height="526" loading="eager" decoding="async"><figcaption>WHY CHOOSE US · BRAND</figcaption></figure>' +
          '<figure class="sc-safe-subcard"><img src="' + safeQuoteAdminImage + '" alt="The Safe Quote workspace form builder and lead management admin portal" width="1024" height="489" loading="eager" decoding="async"><figcaption>ADMIN · FORM BUILDER</figcaption></figure>' +
        '</div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE WEBSITE &amp; ADMIN CAPTURES · THE SAFE QUOTE</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function hrms() {
    return '<div class="sc-art sc-hrms" role="img" aria-label="People Operations HRMS Executive Command Center dashboard">' + topLine('People Operations <span>HRMS</span>', 'WORKFORCE &amp; OPERATIONS SUITE', 'people') +
      '<div class="sc-hr-stage">' +
        '<div class="sc-hr-frame"><img src="' + hrmsCommandImage + '" alt="HRMS Command Center dashboard showing 1,482 users, 12 active portals, attendance metrics, and system health" width="1024" height="571" loading="eager" decoding="async"></div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE PLATFORM CAPTURE · COMMAND CENTER</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function leadflow() {
    return '<div class="sc-art sc-leadflow" role="img" aria-label="LeadFlow CRM Manager Dashboard and Go Connectivo CRM platform">' +
      topLine('LEADFLOW <span>CRM</span>', 'DIALER &amp; LEAD WORKSPACE', 'people') +
      '<div class="sc-leadflow-stage">' +
        '<div class="sc-leadflow-frame"><img src="' + leadflowDashboardImage + '" alt="LeadFlow CRM Manager Dashboard showing dialer search, dialer sales, campaign assignment, transfer call metrics, and lead pipeline status" width="1024" height="479" loading="eager" decoding="async"></div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE CRM CAPTURE · LEADFLOW MANAGER DASHBOARD</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function pettycash() {
    return '<div class="sc-art sc-pettycash" role="img" aria-label="Petty Cash multi-office expense management platform screenshots across overview and team access views">' +
      topLine('PETTY CASH', 'WEB · MOBILE · DESKTOP', 'wallet') +
      '<div class="sc-pc-stage">' +
        '<div class="sc-pc-phones">' +
          '<figure class="sc-pc-phone sc-pc-phone-main"><img src="' + pettyOverviewImage + '" alt="Petty Cash dark mode financial overview dashboard showing PKR 120,000 allocated funds, spending chart, and recent activity" width="500" height="800" loading="eager" decoding="async"><figcaption>OVERVIEW · DARK UI</figcaption></figure>' +
          '<figure class="sc-pc-phone sc-pc-phone-side"><img src="' + pettyUsersImage + '" alt="Petty Cash light mode multi-office user and role management screen showing 24 users across 5 offices" width="450" height="800" loading="eager" decoding="async"><figcaption>USERS &amp; ROLES · LIGHT UI</figcaption></figure>' +
        '</div>' +
        '<div class="sc-pc-meta">' +
          '<span class="sc-pc-badge">LIVE PLATFORM</span>' +
          '<strong>Multi-Office Financial Control</strong>' +
          '<ul class="sc-pc-points">' +
            '<li><i></i><span>Daily spending, advances &amp; reimbursements</span></li>' +
            '<li><i></i><span>Digital receipt uploads &amp; cash/card records</span></li>' +
            '<li><i></i><span>Real-time allocated, spent &amp; balance tracking</span></li>' +
            '<li><i></i><span>Role-based dashboards, alerts &amp; reporting</span></li>' +
          '</ul>' +
          '<div class="sc-pc-platforms"><span>WEB</span><span>MOBILE</span><span>DESKTOP</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="sc-caption"><span>ACTUAL LIVE APPLICATION · EXPENSE MANAGEMENT</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function blachecker() {
    return '<div class="sc-art sc-blachecker" role="img" aria-label="BLA Checker Enterprise DNC Compliance and Lead Verification Dashboard">' +
      topLine('BLA <span>CHECKER</span>', 'ENTERPRISE DNC COMPLIANCE', 'shield') +
      '<div class="sc-bla-stage">' +
        '<div class="sc-bla-frame"><img src="' + blaCheckerImage + '" alt="BLA Checker Compliance Dashboard displaying 12,892,312 BLA API Checks, 14,345,000 Leads Checked, 939,857 DNC Intercepted, and 10,028,653 DNC database records" width="1024" height="476" loading="eager" decoding="async"></div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE PLATFORM CAPTURE · DNC COMPLIANCE DASHBOARD</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function voip() {
    return '<div class="sc-art sc-voip" role="img" aria-label="VoIP Portal Advanced Telecom Expense and Operations Overview Dashboard">' +
      topLine('VoIP <span>Portal</span>', 'TELECOM EXPENSE &amp; REPORTING', 'phone') +
      '<div class="sc-voip-stage">' +
        '<div class="sc-voip-frame"><img src="' + voipDashboardImage + '" alt="VoIP Portal Operations Overview showing overall VoIP spend, reporting dialers, campaign spend across ACA, MED MAIN, MED 2.0, and vendor reports" width="1024" height="485" loading="eager" decoding="async"></div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE PLATFORM CAPTURE · OPERATIONS OVERVIEW</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  function qadesk() {
    return '<div class="sc-art sc-qadesk" role="img" aria-label="Quality Assurance Management System Enterprise QA Desk Manager Dashboard">' +
      topLine('Go Connectivo <span>QA</span>', 'ENTERPRISE QA DESK', 'check') +
      '<div class="sc-qa-stage">' +
        '<div class="sc-qa-frame"><img src="' + qaDashboardImage + '" alt="Enterprise QA Desk Manager Dashboard showing LA transfer call metrics, 289 total evaluations, 215 passed calls, and today dialer sales" width="1024" height="479" loading="eager" decoding="async"></div>' +
      '</div>' +
      '<div class="sc-caption"><span>LIVE PLATFORM CAPTURE · MANAGER DASHBOARD</span><span>GO CONNECTIVO ↗</span></div></div>';
  }

  const renderers = { pettycash: pettycash, schedio: schedio, safequote: safequote, hrms: hrms, blachecker: blachecker, voip: voip, qadesk: qadesk, leadflow: leadflow };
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
