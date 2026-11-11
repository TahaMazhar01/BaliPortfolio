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
        <title>{data["project-leadflow"].title}</title>
        <meta name="description" content={data["project-leadflow"].description} />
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
            <p className="eyebrow">WORK / 08 / GO CONNECTIVO</p>
            <h1>LEADFLOW CRM</h1>
            <p className="intro-copy">
              Enterprise LeadFlow CRM built for high-volume sales and dialer
              teams, centralizing campaign routing, lead assignments, real-time
              dialer sales tracking, and reCAPTCHA-protected agent access.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>DIALER, SALES &amp; LEAD MANAGEMENT CRM</span>
              <span>Lead Assignment / Dialer &amp; Sales Tracking / Role-Based CRM</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="leadflow" />
            </div>
            <p className="case-disclosure">
              These views feature live captures from LeadFlow CRM across the
              Manager Dashboard and secure Balitech CRM sign-in gateway.
            </p>
            <div className="petty-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/leadflow-dashboard.jpg"
                    alt="LeadFlow CRM Manager Dashboard displaying dialer search, dialer sales, LA transfer calls, campaign lead assignment, and daily sales breakdown"
                    width={1024}
                    height={479}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    01 / MANAGER DASHBOARD · DIALER &amp; LEADS
                  </span>
                  <h3>Dialer Search, Lead Assignment &amp; Sales</h3>
                  <p>
                    Real-time visibility into transfer calls, agent-wise sales
                    comparisons, accepted or flagged dispositions, campaign
                    filters, and assigned call queues across floor teams.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/leadflow-login.jpg"
                    alt="Balitech CRM Welcome Back login gateway with username, password, and reCAPTCHA verification"
                    width={1024}
                    height={491}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    02 / BALITECH CRM PORTAL · PROTECTED SIGN-IN
                  </span>
                  <h3>reCAPTCHA-Protected CRM Access</h3>
                  <p>
                    Clean role-gated entry portal protecting internal lead
                    inventories, campaign pipelines, and agent workspaces with
                    credential and reCAPTCHA verification.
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
                    Dialer search, dialer sales, and full sales history tracking
                  </li>
                  <li>
                    Lead assignment queues, campaign allocation, and assigned
                    calls management
                  </li>
                  <li>
                    Agent-wise sales analytics and comparative performance views
                  </li>
                  <li>
                    Role-based CRM sign-in gateway protected with reCAPTCHA
                    verification
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / EXECUTION &amp; VISIBILITY</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Give supervisors and sales teams one unified CRM workspace to
                  assign leads, monitor transfer calls across Medicare
                  campaigns, and track accepted, flagged, or pending sales in
                  real time.
                </p>
                <a className="cut-button" href="/contact">
                  Build a custom CRM ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-pettycash">
              <small>NEXT PROJECT</small>
              <span>Petty Cash ↗</span>
            </a>
          </section>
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

