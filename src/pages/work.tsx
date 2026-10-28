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
          <h1 className="work-sr">Selected work — Go Connectivo</h1>
          <section className="tilted-work" id="web-designs">
            <div className="tilted-copy">
              <p className="eyebrow">WEB DESIGN / VISUAL EXPLORATIONS</p>
              <h1>
                EVERY FRAME.
                <br />
                <em>A NEW PERSPECTIVE.</em>
              </h1>
            </div>
            <div className="tilted-band" aria-hidden="true" />
            <div className="tilted-bottom">
              <p>
                A collection of website design references.
                <br />
                Explore our selected project case studies below.
              </p>
            </div>
          </section>
          <div className="work-cinema">
            <section
              className="work-chapter "
              id="work-schedio"
              aria-labelledby="work-title-schedio"
              style={
                {
                  "--chapter-bg": "#f0ece3",
                  "--chapter-order": 0,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <span>01 — 05</span>
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">WEB + MOBILE APPLICATION</p>
                    <h2 id="work-title-schedio">Schedio</h2>
                    <p className="chapter-description">
                      A scheduling and productivity platform that brings
                      meetings, tasks, notes and availability into a connected
                      workspace, with a Flutter mobile application alongside the
                      web experience.
                    </p>
                    <div className="chapter-tags">
                      <span>Laravel</span>
                      <span>Flutter</span>
                      <span>API integration</span>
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
                    The visuals on this page are redesigned interface studies
                    with sample content. Visit the live product to see its
                    current interface.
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
                  "--chapter-order": 1,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <span>02 — 05</span>
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">WEBSITE DESIGN &amp; DEVELOPMENT</p>
                    <h2 id="work-title-safequote">The Safe Quote</h2>
                    <p className="chapter-description">
                      A clean insurance website with a calm visual language,
                      clear coverage information and approachable paths to a
                      quote or conversation.
                    </p>
                    <div className="chapter-tags">
                      <span>Website</span>
                      <span>Responsive UI</span>
                      <span>UX design</span>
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
                  <p>This preview is a capture of the live public website.</p>
                  <a href="#work-hrms">NEXT / BaliTech HRMS ↓</a>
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
                  "--chapter-order": 2,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <span>03 — 05</span>
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">CUSTOM BUSINESS SOFTWARE</p>
                    <h2 id="work-title-hrms">BaliTech HRMS</h2>
                    <p className="chapter-description">
                      An internal HR platform connecting the employee experience
                      with the day-to-day work of HR and management. Its scope
                      spans attendance, recruitment, payroll-related workflows
                      and team communication.
                    </p>
                    <div className="chapter-tags">
                      <span>PHP</span>
                      <span>MariaDB</span>
                      <span>WebSocket services</span>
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
                    This is an illustrative dashboard using fictional sample
                    content. The internal application and its records are not
                    exposed here.
                  </p>
                  <a href="#work-frontier">NEXT / Frontier Bot ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter work-chapter-dark"
              id="work-frontier"
              aria-labelledby="work-title-frontier"
              style={
                {
                  "--chapter-bg": "#101216",
                  "--chapter-order": 3,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <span>04 — 05</span>
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">
                      AI CALLING &amp; VOICE INTEGRATION
                    </p>
                    <h2 id="work-title-frontier">Frontier Bot</h2>
                    <p className="chapter-description">
                      An AI calling integration that supports conversations,
                      qualification questions and transfers to a human closer
                      group within a connected dialer workflow.
                    </p>
                    <div className="chapter-tags">
                      <span>AI integration</span>
                      <span>Voice workflows</span>
                      <span>Dialer integration</span>
                    </div>
                    <a className="chapter-case" href="/project-frontier">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="frontier" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    The conversation and waveform shown here are a visual
                    simulation. This portfolio does not place calls or connect
                    to a live AI service.
                  </p>
                  <a href="#work-school">NEXT / School CRM ↓</a>
                </div>
              </div>
              <div className="chapter-cover" aria-hidden="true" />
            </section>
            <section
              className="work-chapter "
              id="work-school"
              aria-labelledby="work-title-school"
              style={
                {
                  "--chapter-bg": "#e5e8f4",
                  "--chapter-order": 4,
                } as React.CSSProperties
              }
            >
              <div className="work-chapter-inner">
                <div className="work-chapter-top">
                  <span>GO CONNECTIVO / SELECTED WORK</span>
                  <span>05 — 05</span>
                </div>
                <div className="work-chapter-layout">
                  <div className="work-chapter-copy">
                    <p className="eyebrow">MULTI-ROLE SOFTWARE PLATFORM</p>
                    <h2 id="work-title-school">School CRM</h2>
                    <p className="chapter-description">
                      A school CRM designed around distinct logins and
                      dashboards for the people who use it, including super
                      admins, administrators, teachers, accounts teams, parents
                      and students.
                    </p>
                    <div className="chapter-tags">
                      <span>Role-based dashboards</span>
                      <span>Custom software</span>
                      <span>UI / UX</span>
                    </div>
                    <a className="chapter-case" href="/project-school">
                      EXPLORE THE CASE STUDY <span>↗</span>
                    </a>
                  </div>
                  <div className="work-chapter-art">
                    <div className="showcase" data-showcase="school" />
                  </div>
                </div>
                <div className="work-chapter-bottom">
                  <p>
                    The displayed timetable and class content are illustrative
                    design samples, not verified product records or a
                    demonstration of live functionality.
                  </p>
                  <a href="/contact">YOUR PROJECT NEXT ↗</a>
                </div>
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
