import VisualExplorations from "@/components/VisualExplorations";
import SectionProjectButton from "@/components/SectionProjectButton";
import Head from "next/head";
import data from "@/data/pages.json";
import SiteFooter from "@/components/SiteFooter";
import NavigationDialog from "@/components/NavigationDialog";
import ProjectDialog from "@/components/ProjectDialog";
import ProjectBriefDialog from "@/components/ProjectBriefDialog";
import WorkflowDialog from "@/components/WorkflowDialog";
import SiteHeader from "@/components/SiteHeader";
export default function Page() {
  return (
    <>
      <Head>
        <title>{data["work"].title}</title>
        <meta name="description" content={data["work"].description} />
      </Head>
      <div style={{ display: "contents" } as React.CSSProperties}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <svg
          className="icon-defs"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <symbol id="i-arrow" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </symbol>
            <symbol id="i-up" viewBox="0 0 24 24">
              <path d="M6 18 18 6M6 6h12v12" />
            </symbol>
            <symbol id="i-down" viewBox="0 0 24 24">
              <path d="M12 4v16M5 13l7 7 7-7" />
            </symbol>
            <symbol id="i-plus" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" />
            </symbol>
            <symbol id="i-close" viewBox="0 0 24 24">
              <path d="m6 6 12 12M6 18 18 6" />
            </symbol>
            <symbol id="i-check" viewBox="0 0 24 24">
              <path d="m5 12 4 4L19 6" />
            </symbol>
            <symbol id="i-spark" viewBox="0 0 24 24">
              <path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Z" />
            </symbol>
            <symbol id="i-code" viewBox="0 0 24 24">
              <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20" />
            </symbol>
            <symbol id="i-window" viewBox="0 0 24 24">
              <rect x={3} y={4} width={18} height={16} rx={3} />
              <path d="M3 9h18M7 6.5h.1M10 6.5h.1" />
            </symbol>
            <symbol id="i-phone" viewBox="0 0 24 24">
              <rect x={6} y={2} width={12} height={20} rx={3} />
              <path d="M10 5h4m-3 14h2" />
            </symbol>
            <symbol id="i-grid" viewBox="0 0 24 24">
              <rect x={3} y={3} width={7} height={7} rx="1.5" />
              <rect x={14} y={3} width={7} height={7} rx="1.5" />
              <rect x={3} y={14} width={7} height={7} rx="1.5" />
              <rect x={14} y={14} width={7} height={7} rx="1.5" />
            </symbol>
            <symbol id="i-wave" viewBox="0 0 24 24">
              <path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4" />
            </symbol>
            <symbol id="i-mail" viewBox="0 0 24 24">
              <rect x={3} y={5} width={18} height={14} rx={3} />
              <path d="m3 7 9 6 9-6" />
            </symbol>
            <symbol id="i-play" viewBox="0 0 24 24">
              <path d="m9 5 10 7-10 7V5Z" />
            </symbol>
          </defs>
        </svg>
        <div className="page-progress" aria-hidden="true">
          <i />
        </div>
        <SiteHeader />
        <main id="main">
          <VisualExplorations />
          <div className="work-cinema">
            <section
              className="work-chapter work-chapter-dark"
              id="work-pettycash"
              aria-labelledby="work-title-pettycash"
              style={
                {
                  "--chapter-bg": "#101219",
                  "--chapter-order": 0,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PRODUCT</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">WEB + MOBILE + DESKTOP PLATFORM</p>
                    <h2 id="work-title-pettycash">Petty Cash</h2>
                    <p className="chapter-description">
                      A centralized expense management solution giving
                      businesses greater control over daily spending, staff
                      advances, digital receipt uploads, approvals, and
                      multi-office reimbursements.
                    </p>
                    <div className="chapter-tags">
                      <span>Expense management</span>
                      <span>Web, Mobile &amp; Desktop</span>
                      <span>Role-based access</span>
                    </div>
                    <a className="chapter-case" href="/project-pettycash">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="pettycash" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Captures shown are from our actual live Petty Cash
                    application across dark financial overview and light team
                    access modes.
                  </p>
                  <a href="#work-schedio">NEXT / Schedio ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-schedio"
              aria-labelledby="work-title-schedio"
              style={
                {
                  "--chapter-bg": "#f0ece3",
                  "--chapter-order": 1,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PRODUCT</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">INTELLIGENT SCHEDULING &amp; CRM</p>
                    <h2 id="work-title-schedio">Schedio</h2>
                    <p className="chapter-description">
                      Schedio is an intelligent scheduling and business
                      management platform that brings meetings, appointments,
                      client pipelines, and team collaboration into one seamless
                      workspace with real-time web and mobile synchronization.
                    </p>
                    <div className="chapter-tags">
                      <span>Smart Scheduling</span>
                      <span>Client Pipelines</span>
                      <span>Web &amp; Mobile Sync</span>
                    </div>
                    <a className="chapter-case" href="/project-schedio">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="schedio" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live captures from the Schedio Web CRM pipeline, calendar
                    workspace, and mobile app. Visit schedio.live to explore the
                    product.
                  </p>
                  <a href="#work-safequote">NEXT / The Safe Quote ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-safequote"
              aria-labelledby="work-title-safequote"
              style={
                {
                  "--chapter-bg": "#e7edf6",
                  "--chapter-order": 2,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">WEBSITE &amp; LEAD WORKSPACE</p>
                    <h2 id="work-title-safequote">The Safe Quote</h2>
                    <p className="chapter-description">
                      A warm final expense insurance website with clear coverage
                      storytelling, values-led Why Choose Us pages, and a custom
                      versioned Form Builder &amp; leads workspace.
                    </p>
                    <div className="chapter-tags">
                      <span>Website</span>
                      <span>Form Builder CMS</span>
                      <span>Leads &amp; Blog Admin</span>
                    </div>
                    <a className="chapter-case" href="/project-safequote">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="safequote" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    These previews feature captures from the live public
                    website and internal Form Builder workspace.
                  </p>
                  <a href="#work-hrms">NEXT / People Operations HRMS ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-hrms"
              aria-labelledby="work-title-hrms"
              style={
                {
                  "--chapter-bg": "#e4e7e3",
                  "--chapter-order": 3,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">WORKFORCE MANAGEMENT PLATFORM</p>
                    <h2 id="work-title-hrms">People Operations HRMS</h2>
                    <p className="chapter-description">
                      HRMS is a comprehensive workforce management platform that
                      centralizes recruitment, reception, interviews, training
                      and employee administration across multiple branches,
                      connecting biometric attendance, payroll, petty cash, QA
                      and dialer reporting, and built-in communications.
                    </p>
                    <div className="chapter-tags">
                      <span>Biometric &amp; Payroll</span>
                      <span>QA &amp; Dialer</span>
                      <span>Multi-Branch Suite</span>
                    </div>
                    <a className="chapter-case" href="/project-hrms">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="hrms" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live application captures showcasing the Executive Command
                    Center and Employee Self-Service portal.
                  </p>
                  <a href="#work-blachecker">NEXT / BLA Checker ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-blachecker"
              aria-labelledby="work-title-blachecker"
              style={
                {
                  "--chapter-bg": "#e2ede8",
                  "--chapter-order": 4,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PLATFORM</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">ENTERPRISE DNC COMPLIANCE &amp; LEAD VERIFICATION</p>
                    <h2 id="work-title-blachecker">BLA Checker</h2>
                    <p className="chapter-description">
                      Enterprise-grade platform featuring automated bulk lead
                      verification, high-speed DNC database matching, duplicate
                      detection, and BLA API integration with clean CSV/Excel
                      exports, RBAC, and detailed audit logs.
                    </p>
                    <div className="chapter-tags">
                      <span>BLA API Integration</span>
                      <span>DNC Scrubbing Engine</span>
                      <span>CSV &amp; Excel Exports</span>
                    </div>
                    <a className="chapter-case" href="/project-blachecker">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="blachecker" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live Compliance Dashboard capture showing automated
                    multi-stage scrubbing across 14.3M+ leads and 10M+ DNC
                    records.
                  </p>
                  <a href="#work-voip">NEXT / VoIP Portal ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-voip"
              aria-labelledby="work-title-voip"
              style={
                {
                  "--chapter-bg": "#ebe9f5",
                  "--chapter-order": 5,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PLATFORM</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">TELECOM EXPENSE &amp; REPORTING MANAGEMENT</p>
                    <h2 id="work-title-voip">VoIP Portal</h2>
                    <p className="chapter-description">
                      Advanced telecom expense and reporting platform featuring
                      shift-based dialer and vendor spend tracking with
                      half-hourly intervals, campaign-wise analytics, RBAC,
                      audit trails, CSV exports, and PostgreSQL storage.
                    </p>
                    <div className="chapter-tags">
                      <span>PostgreSQL</span>
                      <span>Half-Hourly Reporting</span>
                      <span>RBAC &amp; Audit Trails</span>
                    </div>
                    <a className="chapter-case" href="/project-voip">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="voip" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live Operations Overview capture showcasing multi-campaign
                    VoIP spend and timezone-aware financial reporting.
                  </p>
                  <a href="#work-qa">NEXT / Quality Assurance ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter work-chapter-dark"
              id="work-qa"
              aria-labelledby="work-title-qa"
              style={
                {
                  "--chapter-bg": "#101219",
                  "--chapter-order": 6,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PLATFORM</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">ENTERPRISE QA DESK</p>
                    <h2 id="work-title-qa">Quality Assurance</h2>
                    <p className="chapter-description">
                      Centralized Quality Assurance Management System
                      streamlining employee performance evaluations, structured
                      scorecards, quality monitoring, evaluation history, and
                      management analytics for operational efficiency.
                    </p>
                    <div className="chapter-tags">
                      <span>Structured Scorecards</span>
                      <span>Call Monitoring</span>
                      <span>Performance Analytics</span>
                    </div>
                    <a className="chapter-case" href="/project-qa">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="qadesk" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live Enterprise QA Desk capture displaying Manager Dashboard
                    evaluations, transfer metrics, and dialer sales tracking.
                  </p>
                  <a href="#work-leadflow">NEXT / LeadFlow CRM ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter work-chapter-dark"
              id="work-leadflow"
              aria-labelledby="work-title-leadflow"
              style={
                {
                  "--chapter-bg": "#11182c",
                  "--chapter-order": 7,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / LIVE PLATFORM</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">DIALER, SALES &amp; LEAD MANAGEMENT CRM</p>
                    <h2 id="work-title-leadflow">LeadFlow CRM</h2>
                    <p className="chapter-description">
                      Enterprise LeadFlow CRM built for high-volume sales and
                      dialer teams, centralizing campaign routing, lead
                      assignments, real-time dialer sales tracking, and
                      reCAPTCHA-protected agent access.
                    </p>
                    <div className="chapter-tags">
                      <span>Lead Assignment</span>
                      <span>Dialer &amp; Sales Tracking</span>
                      <span>Role-Based CRM</span>
                    </div>
                    <a className="chapter-case" href="/project-leadflow">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="leadflow" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    Live LeadFlow CRM capture across Manager Dashboard metrics,
                    transfer call monitoring, and secure Go Connectivo CRM sign-in.
                  </p>
                  <a href="#work-crm">NEXT / Business CRM ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter work-chapter-dark"
              id="work-crm"
              aria-labelledby="work-title-crm"
              style={{ "--chapter-bg": "#16181d", "--chapter-order": 8 } as React.CSSProperties}
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <SectionProjectButton />
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">CUSTOM BUSINESS SOFTWARE</p>
                    <h2 id="work-title-crm">Business CRM</h2>
                    <p className="chapter-description">
                      Track lead operations, monitor campaigns, and configure filtered data exports.
                    </p>
                    <a className="chapter-case" href="/project-crm">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <figure className="crm-screen">
                      <img src="/assets/crm/dashboard.webp" alt="Business CRM command center" width={1294} height={674} loading="lazy" decoding="async" />
                    </figure>
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <a href="/contact">YOUR PROJECT NEXT ↗</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section className="work-chapter work-chapter-dark" id="work-sales-arena" aria-labelledby="work-title-sales-arena" style={{ "--chapter-bg": "#121022", "--chapter-order": 9 } as React.CSSProperties}>
              <div className="work-chapter-inner">
                <div className="work-chapter-top"><span>GO CONNECTIVO / SALES GAMIFICATION</span><SectionProjectButton /></div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">REAL-TIME PERFORMANCE. SHARED CELEBRATIONS.</p>
                    <h2 id="work-title-sales-arena">Sales Arena</h2>
                    <p className="chapter-description">Validated sales become live broadcasts, dynamic leaderboards, team competitions and milestone celebrations. Automated rewards, cash bonuses and Spin &amp; Win bring recognition to the sales floor, with centralized controls, CRM integration and multi-screen displays.</p>
                    <div className="chapter-tags"><span>Live Leaderboards</span><span>Team Competitions</span><span>Rewards &amp; Spin to Win</span></div>
                    <a className="chapter-case" href="/project-sales-arena">EXPLORE THE PROJECT <span>↗</span></a>
                  </div>
                  <div className="work-chapter-art"><figure className="crm-screen"><img src="/assets/sales-arena/championship.jpg" alt="Sales Arena monthly championship and live sales leaderboard" width={800} height={450} loading="lazy" decoding="async" /></figure></div>
                </div>
                <div className="work-chapter-bottom"><p>Real platform screens: monthly championships and head-to-head team competitions.</p><a href="/project-sales-arena">VIEW BOTH SCREENS ↗</a></div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
          </div>
          <SiteFooter />
        </main>
        <NavigationDialog />
        <ProjectDialog />
        <ProjectBriefDialog />
        <WorkflowDialog />
        <div className="toast" role="status" aria-live="polite" id="toast" />
        <noscript>
          Project interactions need JavaScript. Email support@goconnectivo.com
          to start a conversation.
        </noscript>
      </div>
    </>
  );
}
