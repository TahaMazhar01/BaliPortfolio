import { RollingTextList } from "@/components/ui/rolling-list";
import ServicesAccordion from "@/components/ServicesAccordion";
import PricingSection from "@/components/PricingSection";
import Head from "next/head";
import WorkingTogether from "@/components/WorkingTogether";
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
        <title>{data["studio"].title}</title>
        <meta name="description" content={data["studio"].description} />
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
          <section className="page-intro studio-brand-hero" aria-labelledby="studio-hero-title">
            <div className="studio-brand-copy">
              <p className="eyebrow">03 / GO CONNECTIVO</p>
              <h1 id="studio-hero-title">GOOD QUESTIONS.<br /><span>GREAT BUILDS.</span></h1>
              <p className="intro-copy">We’re Go Connectivo. A digital studio connecting thoughtful design with practical engineering.</p>
            </div>
            <div className="studio-brand-visual">
              <img src="/assets/studio-bali-brand-1200.webp" srcSet="/assets/studio-bali-brand-640.webp 640w, /assets/studio-bali-brand-1200.webp 1200w" sizes="(max-width: 700px) 85vw, 46vw" width={1254} height={1254} alt="Bali, the Go Connectivo robot mascot, with our orange triple-C emblem" fetchPriority="high" decoding="async" />
            </div>
          </section>
          <section
            className="studio-section"
            id="studio"
            aria-labelledby="studio-title"
          >
            <canvas
              className="contour-canvas"
              data-contour="light"
              aria-hidden="true"
            />
            <div className="section-label">
              <span>03 / INSIDE THE STUDIO</span>
              <span>THINK CLEARLY. BUILD CAREFULLY.</span>
            </div>
            <div className="studio-layout">
              <div className="studio-heading">
                <h2 className="display reveal" id="studio-title">
                  GOOD PEOPLE.
                  <br />
                  GOOD QUESTIONS.
                  <br />
                  <span>GREAT BUILDS.</span>
                </h2>
                <p className="studio-copy reveal">
                  We’re Go Connectivo. A digital studio bringing design,
                  development and connected technology into the same
                  conversation.
                </p>
                <p className="studio-copy reveal">
                  We start with the way your business works, then make the
                  experience around it feel effortless.
                </p>
                <button className="cut-button reveal" data-contact>
                  Meet your next team{" "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </button>
              </div>
              <div
                className="studio-composition"
                aria-label="Our approach connects thought, design, and working code"
              >
                <div className="studio-code">
                  <div className="studio-code-top">
                    <span>CONNECTIVO / STUDIO</span>
                    <span>● ● ●</span>
                  </div>
                  <pre aria-label="A creative coding illustration">
                    <span className="code-muted">
                      // ideas deserve to move.
                    </span>
                    {"\n"}
                    <span className="code-keyword">const</span> next ={" "}
                    <span className="code-accent">create</span>({"{"}
                    {"\n"}
                    {"  "}thinking: <span className="code-value">'clear'</span>,
                    {"\n"}
                    {"  "}design:{" "}
                    <span className="code-value">'considered'</span>,{"\n"}
                    {"  "}technology:{" "}
                    <span className="code-value">'connected'</span>,{"\n"}
                    {"  "}builtFor:{" "}
                    <span className="code-value">'your people'</span>
                    {"\n"}
                    {"}"});{"\n"}
                    {"\n"}next.<span className="code-accent">makeItReal</span>
                    ();
                  </pre>
                  <div className="studio-code-bottom">
                    <span>
                      <i /> FROM IDEA TO EXPERIENCE
                    </span>
                    <span>↗</span>
                  </div>
                </div>
                <div className="studio-orange-tag">
                  BUILT
                  <br />
                  WITH
                  <br />
                  <em>INTENT.</em>
                  <span>GO CONNECTIVO / IDEAS INTO MOTION</span>
                </div>
                <span className="studio-annotation">
                  DESIGN × ENGINEERING × A LITTLE CURIOSITY
                </span>
              </div>
            </div>
            <div className="studio-values">
              <span>[ 01 ] THOUGHTFUL BY DESIGN</span>
              <span>[ 02 ] PRACTICAL BY NATURE</span>
              <span>[ 03 ] BUILT TOGETHER</span>
            </div>
          </section>
          <RollingTextList />

          <WorkingTogether />
          <PricingSection />
          <ServicesAccordion />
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

