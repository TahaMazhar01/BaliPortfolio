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
        <title>{data["project-blachecker"].title}</title>
        <meta
          name="description"
          content={data["project-blachecker"].description}
        />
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
            <p className="eyebrow">WORK / 05 / GO CONNECTIVO</p>
            <h1>BLA CHECKER</h1>
            <p className="intro-copy">
              Enterprise DNC Compliance &amp; Lead Verification Platform featuring
              automated bulk lead verification, high-speed DNC database
              matching, duplicate detection, and BLA API integration.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>ENTERPRISE DNC COMPLIANCE &amp; LEAD VERIFICATION</span>
              <span>BLA API Integration / DNC Scrubbing / Bulk CSV &amp; Excel</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="blachecker" />
            </div>
            <p className="case-disclosure">
              This view features the live BLA Checker Compliance Dashboard
              displaying verification volume, clean-rate analytics, and DNC
              database interception.
            </p>
            <div className="petty-case-screens bla-single-screen">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/bla-checker-dashboard.jpg"
                    alt="BLA Checker Compliance Dashboard displaying 12,892,312 BLA API Checks, 14,345,000 Leads Checked, 12,696,514 Clean Numbers, 939,857 DNC Intercepted, and 10,028,653 Total DNC records"
                    width={1024}
                    height={476}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">
                    01 / ENTERPRISE DASHBOARD · MULTI-STAGE SCRUBBING ENGINE
                  </span>
                  <h3>Automated Bulk Verification &amp; Real-Time DNC Suppression</h3>
                  <p>
                    Implemented a multi-stage scrubbing engine with automatic DNC
                    synchronization, real-time processing insights, and clean
                    lead exports in CSV/Excel formats—intercepting local DNC
                    matches before calling the external BLA API to reduce
                    verification costs at scale.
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
                    Automated bulk lead verification &amp; high-speed DNC
                    database matching
                  </li>
                  <li>
                    Deterministic duplicate detection &amp; direct BLA API
                    integration
                  </li>
                  <li>
                    Multi-stage scrubbing engine with automatic DNC
                    synchronization
                  </li>
                  <li>
                    Real-time processing insights &amp; clean lead exports in
                    CSV and Excel formats
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / GOVERNANCE &amp; ARCHITECTURE</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Designed to efficiently handle large-scale lead datasets while
                  reducing verification costs and improving data accuracy—backed
                  by role-based access control, centralized DNC management,
                  detailed audit logs, and configurable API processing.
                </p>
                <a className="cut-button" href="/contact">
                  Build a compliance platform ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-voip">
              <small>NEXT PROJECT</small>
              <span>VoIP Portal ↗</span>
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

