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
        <title>{data["project-safequote"].title}</title>
        <meta
          name="description"
          content={data["project-safequote"].description}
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
            <p className="eyebrow">WORK / 03 / GO CONNECTIVO</p>
            <h1>THE SAFE QUOTE</h1>
            <p className="intro-copy">
              A warm, family-focused final expense insurance website paired with
              a custom Form Builder and lead management workspace built to turn
              delicate conversations into clear, approachable next steps.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>WEBSITE &amp; LEAD WORKSPACE</span>
              <span>Final Expense Web / Form Builder CMS / Leads &amp; Blog Admin</span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="safequote" />
            </div>
            <p className="case-disclosure">
              These views feature live captures from the public The Safe Quote
              website and internal Form Builder workspace.
            </p>
            <div className="petty-case-screens safe-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/safequote-site.jpg"
                    alt="The Safe Quote editorial hero homepage with family photography and clear quote calls to action"
                    width={1024}
                    height={550}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">01 / PUBLIC HOMEPAGE · HERO</span>
                  <h3>Approachable Family-First Positioning</h3>
                  <p>
                    Bold editorial typography, high-trust family photography,
                    and clear paths into plans, Why Choose Us, FAQs, and instant
                    quote requests.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/safequote-why.jpg"
                    alt="The Safe Quote Why Choose Us brand section presenting Our Vision, Our Mission, and Our Promise"
                    width={1024}
                    height={526}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">02 / BRAND STORY · WHY CHOOSE US</span>
                  <h3>Vision, Mission &amp; No-Pressure Guidance</h3>
                  <p>
                    Human storytelling that communicates care across
                    generations with transparent explanations and zero pressure
                    to enroll.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap is-landscape">
                  <img
                    src="/assets/safequote-admin.jpg"
                    alt="The Safe Quote workspace Form Builder admin view with live preview, versioning, leads, and blog articles"
                    width={1024}
                    height={489}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">03 / ADMIN PORTAL · FORM BUILDER</span>
                  <h3>Versioned Quote Forms &amp; Leads Workspace</h3>
                  <p>
                    Dedicated workspace uniting incoming Leads, a versioned Form
                    Builder (up to 30 fields with live preview), and Blog
                    Articles management.
                  </p>
                </figcaption>
              </figure>
            </div>
            <div className="case-story">
              <div>
                <p className="eyebrow">01 / THE SCOPE</p>
                <h2>
                  WHAT WE
                  <br />
                  CONNECTED.
                </h2>
                <ul>
                  <li>Brand-led editorial homepage and coverage pages</li>
                  <li>Values-driven Why Choose Us, FAQs, and Blog experience</li>
                  <li>Versioned Form Builder admin with live preview</li>
                  <li>Centralized Leads capture and consent tracking</li>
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
                  Give important family coverage decisions space to breathe
                  through warm imagery and calm typography, while equipping the
                  internal team with a custom workspace to publish form updates,
                  preserve historical lead schemas, and manage articles from one
                  place.
                </p>
                <a
                  className="cut-button"
                  href="https://thesafequote.com/"
                  target="_blank"
                  rel="noopener"
                >
                  Visit the website ↗
                </a>
              </div>
            </div>
            <a className="next-project" href="/project-hrms">
              <small>NEXT PROJECT</small>
              <span>People Operations HRMS ↗</span>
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
