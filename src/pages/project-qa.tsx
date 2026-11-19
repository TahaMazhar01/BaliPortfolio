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
        <title>{data["project-qa"].title}</title>
        <meta name="description" content={data["project-qa"].description} />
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
            <p className="eyebrow">WORK / 07 / GO CONNECTIVO</p>
            <h1>QUALITY ASSURANCE</h1>
            <p className="intro-copy">
              Quality Assurance Management System — a centralized Quality Assurance
              Management System developed to streamline employee performance
              evaluations, quality monitoring, and operational workflows.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>ENTERPRISE QA DESK</span>
              <span>Structured Scorecards / Call Monitoring / Performance Analytics</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="qadesk" />
            </div>
            <p className="case-disclosure">
              These views feature live captures from Enterprise QA Desk across
              the Manager Dashboard and BPO QA Staff Login portal.
            </p>
            <div className="petty-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/qa-dashboard.jpg"
                    alt="Enterprise QA Desk Manager Dashboard showing LA transfer call counts, 289 total evaluations, 215 passed calls, 65 failed, 9 flagged, and today dialer sales metrics"
                    width={1024}
                    height={479}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    01 / MANAGER DASHBOARD · EVALUATIONS &amp; ANALYTICS
                  </span>
                  <h3>Quality Monitoring, Dialer Sales &amp; History</h3>
                  <p>
                    Features include centralized reporting, performance
                    analytics, evaluation history, and streamlined coordination
                    between QA teams and management.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/qa-login.jpg"
                    alt="Enterprise QA Desk dark login portal highlighting Call Monitoring, Agent Scorecards, and Real-Time Reports for BPO teams"
                    width={1024}
                    height={480}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    02 / BPO QA WORKSPACE · ROLE-GATED ACCESS
                  </span>
                  <h3>Scorecards, Feedback &amp; Call Monitoring</h3>
                  <p>
                    Designed to support structured QA assessments,
                    scorecard-based evaluations, feedback management, and
                    performance tracking inside one secure workspace.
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
                    Structured QA assessments and scorecard-based evaluations
                  </li>
                  <li>
                    Call monitoring, flagged review queues, and feedback
                    management
                  </li>
                  <li>
                    Centralized reporting, performance analytics, and evaluation
                    history tracking
                  </li>
                  <li>
                    Dialer sales tracking, campaign assignment, and team
                    leaderboards
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / ACCOUNTABILITY &amp; EFFICIENCY</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Built to improve evaluation consistency, accountability, and
                  overall operational efficiency—providing streamlined
                  coordination between QA analysts, floor supervisors, and
                  management.
                </p>
                <a className="cut-button" href="/contact">
                  Build a QA platform ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-leadflow">
              <small>NEXT PROJECT</small>
              <span>LeadFlow CRM ↗</span>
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

