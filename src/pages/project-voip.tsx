import Head from "next/head";
import data from "@/data/pages.json";
import SiteFooter from "@/components/SiteFooter";
import StudioContactCTA from "@/components/StudioContactCTA";
import NavigationDialog from "@/components/NavigationDialog";
import ProjectDialog from "@/components/ProjectDialog";
import ProjectBriefDialog from "@/components/ProjectBriefDialog";
import WorkflowDialog from "@/components/WorkflowDialog";
import SiteHeader from "@/components/SiteHeader";

export default function Page() {
  return (
    <>
      <Head>
        <title>{data["project-voip"].title}</title>
        <meta name="description" content={data["project-voip"].description} />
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
          <section className="page-intro">
            <p className="eyebrow">WORK / 06 / GO CONNECTIVO</p>
            <h1>VOIP PORTAL</h1>
            <p className="intro-copy">
              VoIP Portal – Advanced Telecom Expense &amp; Reporting Management
              System. Developed a comprehensive VoIP Expense Management Platform
              featuring shift-based dialer and vendor spend tracking with
              half-hourly and hourly reporting intervals.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>TELECOM EXPENSE &amp; REPORTING MANAGEMENT</span>
              <span>PostgreSQL / Half-Hourly Intervals / RBAC &amp; Audit Trails</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="voip" />
            </div>
            <p className="case-disclosure">
              These views feature live captures from our VoIP Portal workspace
              across the Super Admin Operations Overview and Portal Gateway.
            </p>
            <div className="petty-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/voip-dashboard.jpg"
                    alt="VoIP Portal Super Admin Operations Overview showing overall VoIP spend, reporting dialers, campaign-wise spend across ACA, MED MAIN, MED 2.0, and vendor reports"
                    width={1024}
                    height={485}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    01 / FINANCIAL DASHBOARD · OPERATIONS OVERVIEW
                  </span>
                  <h3>Campaign Spend, Half-Hourly &amp; Shift Analytics</h3>
                  <p>
                    Implemented real-time cost calculations, campaign-wise
                    analytics, cumulative spend monitoring, and interactive
                    financial dashboards with advanced date-range filtering
                    across every dialer and vendor.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/voip-login.jpg"
                    alt="VoIP Portal sign-in workspace gateway displaying Connected Operations waveform and Go Connectivo branding"
                    width={1024}
                    height={480}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    02 / ACCESS &amp; GOVERNANCE · CONNECTED OPERATIONS
                  </span>
                  <h3>Role-Based Access &amp; Auditable History</h3>
                  <p>
                    Integrated role-based access control, detailed audit trails,
                    historical data management, report restoration, and CSV
                    exports behind a dedicated multi-admin workspace gateway.
                  </p>
                </figcaption>
              </figure>
            </div>
            <div className="case-story">
              <div>
                <p className="eyebrow">01 / PLATFORM CAPABILITIES</p>
                <h2>
                  WHAT WE
                  <br />
                  CONNECTED.
                </h2>
                <ul>
                  <li>
                    Shift-based dialer and vendor spend tracking with
                    half-hourly and hourly reporting intervals
                  </li>
                  <li>
                    Real-time cost calculations, campaign-wise analytics, and
                    cumulative spend monitoring
                  </li>
                  <li>
                    Interactive financial dashboards with advanced date-range
                    filtering and CSV exports
                  </li>
                  <li>
                    Role-based access control, detailed audit trails, historical
                    data management, and report restoration
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / TRANSPARENCY &amp; STORAGE</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Designed with timezone-aware reporting, transactional data
                  handling, and secure PostgreSQL storage to ensure accurate
                  financial tracking and operational transparency across
                  campaigns, dialers, and vendors.
                </p>
                <a className="cut-button" href="/contact">
                  Build a reporting platform ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-qa">
              <small>NEXT PROJECT</small>
              <span>Quality Assurance ↗</span>
            </a>
          </section>
          <StudioContactCTA />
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

