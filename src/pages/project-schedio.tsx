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
        <title>{data["project-schedio"].title}</title>
        <meta
          name="description"
          content={data["project-schedio"].description}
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
            <p className="eyebrow">WORK / 02 / GO CONNECTIVO</p>
            <h1>SCHEDIO</h1>
            <p className="intro-copy">
              Schedio is an intelligent scheduling and business management
              platform that brings meetings, appointments, client pipelines, and
              team collaboration into one seamless workspace. With smart
              scheduling, automated reminders, and real time synchronization
              across web and mobile, Schedio simplifies daily operations,
              enhances productivity, and strengthens client relationships. Spend
              less time managing tasks and more time growing your business.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>INTELLIGENT SCHEDULING &amp; CRM</span>
              <span>Smart Scheduling / Client Pipelines / Web &amp; Mobile Sync</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="schedio" />
            </div>
            <p className="case-disclosure">
              These views feature live captures across the Schedio Web CRM
              pipeline, executive calendar workspace, and mobile app.
            </p>
            <div className="petty-case-screens safe-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/schedio-pipeline.jpg"
                    alt="Schedio Business Development Pipeline Kanban board across Discovery, Scheduled, Paperwork/Onboarding, and Onboarded stages with Schedio AI Copilot"
                    width={1024}
                    height={485}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">01 / WEB WORKSPACE · CLIENT PIPELINES</span>
                  <h3>Kanban &amp; 1-Click Deal Synchronization</h3>
                  <p>
                    Interactive BD CRM pipeline with Kanban Board and
                    Spreadsheet views, 1-click stage shifting, and live sync
                    across web and mobile.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/schedio-overview.jpg"
                    alt="Schedio Executive Calendar Workspace showing Today's Overview, live public booking link schedio.live/book/5, and morning/afternoon slots"
                    width={1024}
                    height={489}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">02 / WEB WORKSPACE · SMART SCHEDULING</span>
                  <h3>Executive Calendar &amp; Public Booking Links</h3>
                  <p>
                    Unified schedule overview with shareable public booking
                    pages, morning and afternoon time slots, meeting suites, and
                    automated reminders.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-portrait-compact">
                  <img
                    src="/assets/schedio-mobile.jpg"
                    alt="Schedio mobile app showing Business Development Deal Pipeline board, client cards, and shift stage actions"
                    width={448}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">03 / MOBILE APP · REAL-TIME SYNC</span>
                  <h3>On-The-Go Meetings &amp; Deal Pipeline</h3>
                  <p>
                    Native mobile companion keeping Home, Calendar, Meetings,
                    and client Deal Pipelines synchronized instantaneously with
                    the desktop workspace.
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
                    Unified meetings, client appointments, and team
                    collaboration workspace
                  </li>
                  <li>
                    Business Development CRM pipelines with Kanban and
                    Spreadsheet views
                  </li>
                  <li>
                    Smart scheduling, public booking links, and automated
                    reminders
                  </li>
                  <li>
                    Real-time bidirectional synchronization across web and
                    mobile apps
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / THE APPROACH</p>
                <h2>
                  BUILT WITH
                  <br />
                  INTENT.
                </h2>
                <p>
                  Simplify daily operations inside one connected product so
                  teams spend less time coordinating logistics and more time
                  building lasting client relationships and growing their
                  business.
                </p>
                <a
                  className="cut-button"
                  href="https://schedio.live"
                  target="_blank"
                  rel="noopener"
                >
                  Visit Schedio ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-safequote">
              <small>NEXT PROJECT</small>
              <span>The Safe Quote ↗</span>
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
