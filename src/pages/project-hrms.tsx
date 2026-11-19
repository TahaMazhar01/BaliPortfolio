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
        <title>{data["project-hrms"].title}</title>
        <meta name="description" content={data["project-hrms"].description} />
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
            <p className="eyebrow">WORK / 04 / GO CONNECTIVO</p>
            <h1>PEOPLE OPERATIONS HRMS</h1>
            <p className="intro-copy">
              HRMS is a comprehensive workforce management platform that
              centralizes recruitment, reception, interviews, training and
              employee administration across multiple branches.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>WORKFORCE MANAGEMENT PLATFORM</span>
              <span>Biometric &amp; Payroll / QA &amp; Dialer / Multi-Branch Suite</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="hrms" />
            </div>
            <p className="case-disclosure">
              These views feature live captures from our HRMS platform across the
              Executive Command Center and Employee Self-Service portal.
            </p>
            <div className="petty-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/hrms-command.jpg"
                    alt="HRMS Executive Command Center showing 1,482 total users, 12 active portals, 578 today attendance, 99.9% system health, user growth trend, and department distribution"
                    width={1024}
                    height={571}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">01 / EXECUTIVE SUITE · COMMAND CENTER</span>
                  <h3>Multi-Branch Finance, Payroll &amp; Portal Control</h3>
                  <p>
                    Integrated biometric and remote attendance, leave management,
                    payroll administration, employee advances, payslips,
                    bank-file exports and petty cash connect workforce and
                    financial operations.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/hrms-dashboard.jpg"
                    alt="HRMS Employee Self-Service dashboard displaying biometric shift timer, Launch Dialer button, reporting hierarchy, activities calendar, leave approvals, and built-in chat"
                    width={1024}
                    height={571}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">02 / WORKSPACE · EMPLOYEE SELF-SERVICE</span>
                  <h3>Biometric Shifts, Dialer, QA &amp; Hierarchies</h3>
                  <p>
                    Employee self-service portals, reporting hierarchies, daily
                    reports, timesheets, productivity dashboards, QA and dialer
                    reporting provide managers with structured visibility into
                    team activity and performance.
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
                    Recruitment, reception, interviews, training and
                    multi-branch employee administration
                  </li>
                  <li>
                    Biometric and remote attendance, leave management, payroll
                    administration, employee advances, payslips and bank-file
                    exports
                  </li>
                  <li>
                    Integrated petty cash linking workforce and financial
                    operations
                  </li>
                  <li>
                    Self-service portals, reporting hierarchies, daily reports,
                    timesheets, productivity dashboards, QA and dialer reporting
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / CONNECTED OPERATIONS</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Built-in chat, internal mail, calling, departmental service
                  requests, policy access and system integrations help
                  organizations simplify administration, strengthen coordination
                  and make informed operational decisions.
                </p>
                <a className="cut-button" href="/contact">
                  Build an enterprise platform ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-blachecker">
              <small>NEXT PROJECT</small>
              <span>BLA Checker ↗</span>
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
