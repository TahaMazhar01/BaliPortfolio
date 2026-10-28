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
        <title>{data["expertise"].title}</title>
        <meta name="description" content={data["expertise"].description} />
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
            <p className="eyebrow">02 / GO CONNECTIVO</p>
            <h1>
              EVERY PART.
              <br />
              <span>CONNECTED.</span>
            </h1>
            <p className="intro-copy">
              From the first screen to the systems behind it. Find the right
              starting point for your next project.
            </p>
            <nav className="expertise-jumpnav" aria-label="Explore expertise">
              <a href="#ai-solutions">AI solutions ↗</a>
              <a href="#ui-styles">UI styles ↗</a>
              <a href="#website-themes">Website themes ↗</a>
              <a href="#toolkit">62 tools ↗</a>
            </nav>
          </section>
          <section
            className="services-section"
            id="services"
            aria-labelledby="services-title"
          >
            <div className="section-label">
              <span>04 / OUR EXPERTISE</span>
              <span>FROM THE FIRST SCREEN TO THE LAST CONNECTION</span>
            </div>
            <div className="expertise-heading">
              <h2 id="services-title" className="display reveal">
                ONE TEAM.
                <br />
                <span>MANY POSSIBILITIES.</span>
              </h2>
              <p>
                Bring the idea.
                <br /> We’ll bring the design,
                <br /> the build, and the connections.
              </p>
            </div>
            <div className="services-list">
              <details className="service-item reveal" open>
                <summary>
                  <span className="service-number">01</span>
                  <span className="service-icon">
                    <svg>
                      <use href="#i-window" />
                    </svg>
                  </span>
                  <h3>Web design &amp; development</h3>
                  <span className="service-short">
                    MAKE THE RIGHT FIRST IMPRESSION
                  </span>
                  <span className="service-toggle">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="service-content">
                  <p>
                    Websites that express your brand, make the next step clear,
                    and feel considered on every screen. From a focused landing
                    page to your full digital presence.
                  </p>
                  <div className="service-pills">
                    <span>Business websites</span>
                    <span>Landing pages</span>
                    <span>Responsive experiences</span>
                    <span>CMS development</span>
                  </div>
                  <button
                    className="text-link"
                    data-contact
                    data-service="Website"
                  >
                    Let's build your website{" "}
                    <svg>
                      <use href="#i-up" />
                    </svg>
                  </button>
                </div>
              </details>
              <details className="service-item reveal">
                <summary>
                  <span className="service-number">02</span>
                  <span className="service-icon">
                    <svg>
                      <use href="#i-code" />
                    </svg>
                  </span>
                  <h3>Custom software</h3>
                  <span className="service-short">
                    BUILT AROUND HOW YOU WORK
                  </span>
                  <span className="service-toggle">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="service-content">
                  <p>
                    Turn scattered processes into connected tools. We build
                    CRMs, HR platforms, dashboards and business applications
                    around the people who use them.
                  </p>
                  <div className="service-pills">
                    <span>CRM &amp; HRMS</span>
                    <span>Admin portals</span>
                    <span>Business workflows</span>
                    <span>API integrations</span>
                  </div>
                  <button
                    className="text-link"
                    data-contact
                    data-service="Custom software"
                  >
                    Discuss your software{" "}
                    <svg>
                      <use href="#i-up" />
                    </svg>
                  </button>
                </div>
              </details>
              <details className="service-item reveal">
                <summary>
                  <span className="service-number">03</span>
                  <span className="service-icon">
                    <svg>
                      <use href="#i-spark" />
                    </svg>
                  </span>
                  <h3>AI tools &amp; automation</h3>
                  <span className="service-short">
                    LESS REPETITION. MORE POSSIBILITY.
                  </span>
                  <span className="service-toggle">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="service-content">
                  <p>
                    Useful AI belongs inside real workflows. We connect
                    assistants, voice tools and automated handoffs to the
                    systems your team already relies on.
                  </p>
                  <div className="service-pills">
                    <span>AI assistants</span>
                    <span>Voice agents</span>
                    <span>Workflow automation</span>
                    <span>Human handoff</span>
                  </div>
                  <button
                    className="text-link"
                    data-contact
                    data-service="AI & automation"
                  >
                    Explore an AI workflow{" "}
                    <svg>
                      <use href="#i-up" />
                    </svg>
                  </button>
                </div>
              </details>
              <details className="service-item reveal">
                <summary>
                  <span className="service-number">04</span>
                  <span className="service-icon">
                    <svg>
                      <use href="#i-phone" />
                    </svg>
                  </span>
                  <h3>Mobile experiences</h3>
                  <span className="service-short">
                    YOUR PRODUCT, WITHIN REACH
                  </span>
                  <span className="service-toggle">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="service-content">
                  <p>
                    Bring your product to the screens people keep closest. We
                    design mobile journeys and build Flutter applications
                    connected to your backend.
                  </p>
                  <div className="service-pills">
                    <span>Flutter development</span>
                    <span>App UI / UX</span>
                    <span>API integration</span>
                    <span>Product prototyping</span>
                  </div>
                  <button
                    className="text-link"
                    data-contact
                    data-service="Mobile app"
                  >
                    Talk about your app{" "}
                    <svg>
                      <use href="#i-up" />
                    </svg>
                  </button>
                </div>
              </details>
              <details className="service-item reveal">
                <summary>
                  <span className="service-number">05</span>
                  <span className="service-icon">
                    <svg>
                      <use href="#i-wave" />
                    </svg>
                  </span>
                  <h3>VoIP &amp; connected systems</h3>
                  <span className="service-short">
                    KEEP THE CONVERSATION GOING
                  </span>
                  <span className="service-toggle">
                    <svg>
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="service-content">
                  <p>
                    Connect communication to your business. Our voice services
                    include dialers, business VoIP, SIP trunking and
                    contact-center tools.
                  </p>
                  <div className="service-pills">
                    <span>Business VoIP</span>
                    <span>Dialer development</span>
                    <span>Contact centers</span>
                    <span>SIP integration</span>
                  </div>
                  <a
                    className="text-link"
                    href="https://www.goconnectivo.com/services"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore our voice services{" "}
                    <svg>
                      <use href="#i-up" />
                    </svg>
                  </a>
                </div>
              </details>
            </div>
          </section>
          <section
            className="expertise-wheel-section"
            id="ai-solutions"
            data-wheel="ai"
            aria-label="AI & CONNECTED SYSTEMS"
          >
            <div className="ex-kicker">
              <span>02 / AI &amp; CONNECTED SYSTEMS</span>
              <span>DESIGN × ENGINEERING</span>
            </div>
            <div className="ex-heading">
              <h2>
                INTELLIGENCE.
                <br />
                <em>WITH A PURPOSE.</em>
              </h2>
              <p>
                AI that answers questions, connects your tools and takes
                repetitive work off your team. Explore the workflows below.
              </p>
            </div>
            <div className="wheel-layout">
              <div className="wheel-preview">
                <div className="preview-toolbar">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="preview-type">
                    CAPABILITY / VISUAL REFERENCE
                  </span>
                  <button
                    type="button"
                    className="preview-expand"
                    aria-label="Enlarge selected preview"
                  >
                    EXPAND ↗
                  </button>
                </div>
                <div className="wheel-photo">
                  <img
                    src="/assets/ai-previews/rag.png"
                    alt="LangChain retrieval and generation diagram"
                    draggable="false"
                  />
                </div>
                <div className="preview-caption">
                  <span className="preview-source">Visual reference</span>
                  <a
                    className="preview-credit"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SOURCE ↗
                  </a>
                </div>
              </div>
              <div
                className="wheel-stage"
                role="listbox"
                tabIndex={0}
                aria-label="AI & CONNECTED SYSTEMS; use arrow keys to explore"
              >
                <span className="wheel-marker" aria-hidden="true" />
                <div
                  className="wheel-option"
                  id="ai-option-0"
                  role="option"
                  aria-selected="true"
                >
                  RAG &amp; knowledge
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-1"
                  role="option"
                  aria-selected="false"
                >
                  AI agents
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-2"
                  role="option"
                  aria-selected="false"
                >
                  Workflow automation
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-3"
                  role="option"
                  aria-selected="false"
                >
                  Voice AI
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-4"
                  role="option"
                  aria-selected="false"
                >
                  Conversational AI
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-5"
                  role="option"
                  aria-selected="false"
                >
                  Document intelligence
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-6"
                  role="option"
                  aria-selected="false"
                >
                  Semantic search
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-7"
                  role="option"
                  aria-selected="false"
                >
                  Local AI models
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-8"
                  role="option"
                  aria-selected="false"
                >
                  AI evaluation
                </div>
                <div
                  className="wheel-option"
                  id="ai-option-9"
                  role="option"
                  aria-selected="false"
                >
                  Data &amp; analytics
                </div>
              </div>
            </div>
            <div className="wheel-controls">
              <span className="wheel-counter">01 / 10</span>
              <p>DRAG OR SCROLL THE LIST · USE ↑ ↓ KEYS</p>
              <div>
                <button
                  type="button"
                  data-wheel-prev
                  aria-label="Previous item"
                >
                  ↑
                </button>
                <button type="button" data-wheel-next aria-label="Next item">
                  ↓
                </button>
              </div>
            </div>
            <div className="wheel-detail">
              <div>
                <h3>Answers grounded in your information.</h3>
                <p>
                  Connect document collections, retrieve relevant passages and
                  return answers with sources. Useful for internal knowledge
                  assistants, help centres and product documentation.
                </p>
              </div>
              <div className="wheel-related">
                <div className="wheel-tags" />
                <a
                  className="wheel-link"
                  href="https://docs.langchain.com/oss/python/deepagents/rag"
                >
                  Explore platform ↗
                </a>
              </div>
            </div>
            <span className="wheel-announcement sr-only" aria-live="polite" />
          </section>
          <section
            className="expertise-wheel-section"
            id="ui-styles"
            data-wheel="styles"
            aria-label="VISUAL UI STYLES"
          >
            <div className="ex-kicker">
              <span>03 / VISUAL UI STYLES</span>
              <span>DESIGN × ENGINEERING</span>
            </div>
            <div className="ex-heading">
              <h2>
                A DIFFERENT LOOK.
                <br />
                <em>THE SAME CLARITY.</em>
              </h2>
              <p>
                From glassmorphism to retro, explore a visual direction before
                we shape it around your brand.
              </p>
            </div>
            <div className="wheel-layout">
              <div className="wheel-preview">
                <div className="preview-toolbar">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="preview-type">
                    CAPABILITY / VISUAL REFERENCE
                  </span>
                  <button
                    type="button"
                    className="preview-expand"
                    aria-label="Enlarge selected preview"
                  >
                    EXPAND ↗
                  </button>
                </div>
                <div className="wheel-photo">
                  <img
                    src="/assets/expertise-images/glass-reference.png"
                    alt="Glassmorphic UI open-source demo by heypoom"
                    draggable="false"
                  />
                </div>
                <div className="preview-caption">
                  <span className="preview-source">Visual reference</span>
                  <a
                    className="preview-credit"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SOURCE ↗
                  </a>
                </div>
              </div>
              <div
                className="wheel-stage"
                role="listbox"
                tabIndex={0}
                aria-label="VISUAL UI STYLES; use arrow keys to explore"
              >
                <span className="wheel-marker" aria-hidden="true" />
                <div
                  className="wheel-option"
                  id="styles-option-0"
                  role="option"
                  aria-selected="true"
                >
                  Glassmorphism
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-1"
                  role="option"
                  aria-selected="false"
                >
                  Retro UI
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-2"
                  role="option"
                  aria-selected="false"
                >
                  Neobrutalism
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-3"
                  role="option"
                  aria-selected="false"
                >
                  Minimal UI
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-4"
                  role="option"
                  aria-selected="false"
                >
                  Bento grids
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-5"
                  role="option"
                  aria-selected="false"
                >
                  Dark interfaces
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-6"
                  role="option"
                  aria-selected="false"
                >
                  Neumorphism
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-7"
                  role="option"
                  aria-selected="false"
                >
                  Editorial design
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-8"
                  role="option"
                  aria-selected="false"
                >
                  Gradient &amp; mesh
                </div>
                <div
                  className="wheel-option"
                  id="styles-option-9"
                  role="option"
                  aria-selected="false"
                >
                  Dashboard UI
                </div>
              </div>
            </div>
            <div className="wheel-controls">
              <span className="wheel-counter">01 / 10</span>
              <p>DRAG OR SCROLL THE LIST · USE ↑ ↓ KEYS</p>
              <div>
                <button
                  type="button"
                  data-wheel-prev
                  aria-label="Previous item"
                >
                  ↑
                </button>
                <button type="button" data-wheel-next aria-label="Next item">
                  ↓
                </button>
              </div>
            </div>
            <div className="wheel-detail">
              <div>
                <h3>Layered transparency. Clear hierarchy.</h3>
                <p>
                  Frosted panels, soft colour and depth for modern product
                  experiences. Keep text contrast strong and use blur as a
                  supporting detail.
                </p>
              </div>
              <div className="wheel-related">
                <div className="wheel-tags" />
                <a className="wheel-link" href="/contact">
                  Discuss this direction ↗
                </a>
              </div>
            </div>
            <span className="wheel-announcement sr-only" aria-live="polite" />
          </section>
          <section
            className="expertise-wheel-section"
            id="website-themes"
            data-wheel="themes"
            aria-label="WEBSITE FOUNDATIONS"
          >
            <div className="ex-kicker">
              <span>04 / WEBSITE FOUNDATIONS</span>
              <span>DESIGN × ENGINEERING</span>
            </div>
            <div className="ex-heading">
              <h2>
                A STRONG START.
                <br />
                <em>MADE YOUR OWN.</em>
              </h2>
              <p>
                Real theme previews, tailored implementation. Compare WordPress
                foundations for the way you want to publish and grow.
              </p>
            </div>
            <div className="wheel-layout">
              <div className="wheel-preview">
                <div className="preview-toolbar">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="preview-type">
                    CAPABILITY / VISUAL REFERENCE
                  </span>
                  <button
                    type="button"
                    className="preview-expand"
                    aria-label="Enlarge selected preview"
                  >
                    EXPAND ↗
                  </button>
                </div>
                <div className="wheel-photo">
                  <img
                    src="/assets/expertise-images/theme-astra.jpg"
                    alt="Astra official theme screenshot"
                    draggable="false"
                  />
                </div>
                <div className="preview-caption">
                  <span className="preview-source">Visual reference</span>
                  <a
                    className="preview-credit"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    SOURCE ↗
                  </a>
                </div>
              </div>
              <div
                className="wheel-stage"
                role="listbox"
                tabIndex={0}
                aria-label="WEBSITE FOUNDATIONS; use arrow keys to explore"
              >
                <span className="wheel-marker" aria-hidden="true" />
                <div
                  className="wheel-option"
                  id="themes-option-0"
                  role="option"
                  aria-selected="true"
                >
                  Astra
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-1"
                  role="option"
                  aria-selected="false"
                >
                  Blocksy
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-2"
                  role="option"
                  aria-selected="false"
                >
                  Kadence
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-3"
                  role="option"
                  aria-selected="false"
                >
                  GeneratePress
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-4"
                  role="option"
                  aria-selected="false"
                >
                  Neve
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-5"
                  role="option"
                  aria-selected="false"
                >
                  OceanWP
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-6"
                  role="option"
                  aria-selected="false"
                >
                  Hello Elementor
                </div>
                <div
                  className="wheel-option"
                  id="themes-option-7"
                  role="option"
                  aria-selected="false"
                >
                  Twenty Twenty-Five
                </div>
              </div>
            </div>
            <div className="wheel-controls">
              <span className="wheel-counter">01 / 08</span>
              <p>DRAG OR SCROLL THE LIST · USE ↑ ↓ KEYS</p>
              <div>
                <button
                  type="button"
                  data-wheel-prev
                  aria-label="Previous item"
                >
                  ↑
                </button>
                <button type="button" data-wheel-next aria-label="Next item">
                  ↓
                </button>
              </div>
            </div>
            <div className="wheel-detail">
              <div>
                <h3>A flexible foundation.</h3>
                <p>
                  Build a business site, portfolio or store around Astra and a
                  matching page-building workflow.
                </p>
              </div>
              <div className="wheel-related">
                <div className="wheel-tags" />
                <a
                  className="wheel-link"
                  href="https://wordpress.org/themes/astra/"
                >
                  View official theme ↗
                </a>
              </div>
            </div>
            <span className="wheel-announcement sr-only" aria-live="polite" />
          </section>
          <section
            className="systems stack-layer"
            id="systems"
            data-stack-layer
            aria-labelledby="systems-title"
          >
            <div className="systems-surface" data-stack-surface>
              <canvas
                className="checker-seam"
                data-checker="light"
                aria-hidden="true"
              />
              <div className="systems-grid" aria-hidden="true" />
              <div className="systems-heading">
                <p className="eyebrow reveal">01 / CONNECTED BY DESIGN</p>
                <h2 id="systems-title" className="display reveal">
                  BUILT TO
                  <br />
                  WORK.
                  <br />
                  <span>TOGETHER.</span>
                </h2>
                <p className="systems-intro reveal">
                  A great website is only the start.
                  <br /> We connect the experience, the software
                  <br /> and the intelligence behind it.
                </p>
                <button className="text-link light-link" data-workflow-demo>
                  See AI in action{" "}
                  <svg>
                    <use href="#i-up" />
                  </svg>
                </button>
              </div>
              <div
                className="system-map"
                aria-label="Websites, software, AI, and mobile products connected in one workflow"
              >
                <div className="map-topline">
                  <span>
                    <i /> THE CONNECTIVO SYSTEM
                  </span>
                  <span>DESIGN → DEVELOP → CONNECT</span>
                </div>
                <svg
                  data-system-trace
                  viewBox="0 0 1000 630"
                  role="img"
                  aria-label="A connected route from web to software, AI, and mobile"
                >
                  <defs>
                    <pattern
                      id="map-dots"
                      width={16}
                      height={16}
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx={2} cy={2} r="1.25" fill="#53545a" />
                    </pattern>
                    <radialGradient id="map-glow">
                      <stop stopColor="#ff7900" stopOpacity=".12" />
                      <stop offset={1} stopColor="#ff7900" stopOpacity={0} />
                    </radialGradient>
                    <filter
                      id="trace-blur"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation={5} />
                    </filter>
                  </defs>
                  <path
                    d="M70 160 260 90 420 116 590 70 910 170 940 370 780 560 530 540 350 580 120 430Z"
                    fill="url(#map-dots)"
                    opacity=".72"
                  />
                  <ellipse
                    cx={500}
                    cy={320}
                    rx={370}
                    ry={280}
                    fill="url(#map-glow)"
                  />
                  <g className="map-axis">
                    <path d="M0 215H1000M0 445H1000M140 0V630M490 0V630M830 0V630" />
                    <circle cx={490} cy={300} r={220} />
                    <circle cx={490} cy={300} r={188} />
                    <circle cx={490} cy={300} r={50} />
                  </g>
                  <path
                    className="trace-track"
                    d="M140 215H300L365 120H600L680 245H830V360L750 445H460L390 355H140Z"
                  />
                  <path
                    data-trace-glow
                    className="trace-glow"
                    d="M140 215H300L365 120H600L680 245H830V360L750 445H460L390 355H140Z"
                  />
                  <path
                    data-trace-path
                    className="trace-line"
                    d="M140 215H300L365 120H600L680 245H830V360L750 445H460L390 355H140Z"
                  />
                  <g
                    className="trace-node"
                    data-trace-node
                    data-at={0}
                    transform="translate(140 215)"
                  >
                    <circle r={12} />
                    <circle r={4} />
                    <text x={-5} y={-33}>
                      01 / WEB
                    </text>
                    <text className="map-subtext" x={-5} y={-15}>
                      THE FIRST IMPRESSION
                    </text>
                  </g>
                  <g
                    className="trace-node"
                    data-trace-node
                    data-at=".25"
                    transform="translate(490 120)"
                  >
                    <circle r={12} />
                    <circle r={4} />
                    <text x={-20} y={-42}>
                      02 / SOFTWARE
                    </text>
                    <text className="map-subtext" x={-20} y={-23}>
                      THE WORK BEHIND IT
                    </text>
                  </g>
                  <g
                    className="trace-node"
                    data-trace-node
                    data-at=".52"
                    transform="translate(830 280)"
                  >
                    <circle r={12} />
                    <circle r={4} />
                    <text x={22} y={-10}>
                      03 / AI
                    </text>
                    <text className="map-subtext" x={22} y={9}>
                      THE NEXT STEP
                    </text>
                  </g>
                  <g
                    className="trace-node"
                    data-trace-node
                    data-at=".76"
                    transform="translate(490 445)"
                  >
                    <circle r={12} />
                    <circle r={4} />
                    <text x={-15} y={42}>
                      04 / MOBILE
                    </text>
                    <text className="map-subtext" x={-15} y={61}>
                      EVERYDAY, EVERYWHERE
                    </text>
                  </g>
                  <circle data-trace-head r={5} fill="#ffffff" />
                  <g className="map-center" transform="translate(490 300)">
                    <path d="M-18 0H18M0-18V18" />
                    <text y={82} textAnchor="middle">
                      ONE CONNECTED EXPERIENCE
                    </text>
                  </g>
                  <g className="map-coordinate">
                    <text x={35} y={600}>
                      SYSTEM_DIAGRAM / 001
                    </text>
                    <text x={780} y={600}>
                      BUILD WITHOUT SILOS
                    </text>
                  </g>
                </svg>
                <div className="map-bottomline">
                  <span className="trace-state">
                    <i />
                    <span data-trace-status>One connected experience</span>
                  </span>
                  <span>ILLUSTRATIVE WORKFLOW</span>
                </div>
              </div>
              <div className="bracket-panel systems-note">
                <span className="panel-kicker">THE WAY WE THINK</span>
                <p>
                  One clear idea.
                  <br /> Every part connected.
                </p>
                <a href="/expertise" className="text-link light-link">
                  Explore our expertise{" "}
                  <svg>
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
              <div className="section-coordinate" aria-hidden="true">
                [ 01 — 04 ]
              </div>
            </div>
            <div className="stack-shade" data-stack-shade aria-hidden="true" />
          </section>
          <section className="editorial-content">
            <p className="eyebrow">SHAPING THE ENGAGEMENT</p>
            <div className="editorial-heading">
              <h2>
                A CLEAR SCOPE.
                <br />A USEFUL NEXT STEP.
              </h2>
              <p>Start with the context. Shape the right next step.</p>
            </div>
            <div className="editorial-grid">
              <article>
                <span className="editorial-number">01</span>
                <h3>Define the experience</h3>
                <p>
                  We discuss your audience, existing systems and the task people
                  need to complete. That context helps identify the essential
                  pages, roles and flows before visual details take over.
                </p>
              </article>
              <article>
                <span className="editorial-number">02</span>
                <h3>Agree what belongs</h3>
                <p>
                  A focused website, a custom platform and a connected voice
                  workflow require different work. We use the brief to discuss
                  deliverables, dependencies and what can sensibly be phased.
                </p>
              </article>
              <article>
                <span className="editorial-number">03</span>
                <h3>Plan the handover</h3>
                <p>
                  Content ownership, administration, integrations and ongoing
                  changes matter after launch. We discuss these needs early so
                  the proposed solution fits the team that will use it.
                </p>
              </article>
            </div>
          </section>
          <section
            className="technology-section"
            id="technologies"
            aria-labelledby="technology-title"
          >
            <div className="technology-heading">
              <p className="eyebrow">OUR TOOLKIT / BUILT WITH PURPOSE</p>
              <span>TOOLS &amp; TECHNOLOGIES</span>
            </div>
            <h2 id="technology-title">
              THE RIGHT TOOLS.
              <br />
              <em>CONNECTED THINKING.</em>
            </h2>
            <p className="technology-intro">
              From the interface to the application behind it. A selection from
              our portfolio and this website’s stack—chosen around the work, not
              just the trend.
            </p>
            <div className="technology-stage">
              <div className="technology-name" aria-hidden="true">
                JAVASCRIPT
              </div>
              <div className="technology-deck">
                <button
                  className="technology-card"
                  data-tech-name="HTML5"
                  aria-label="HTML5"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/html5.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="CSS"
                  aria-label="CSS"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/css.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="JavaScript"
                  aria-label="JavaScript"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/javascript.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="TypeScript"
                  aria-label="TypeScript"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/typescript.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="React"
                  aria-label="React"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/react.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Next.js"
                  aria-label="Next.js"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/nextdotjs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Node.js"
                  aria-label="Node.js"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/nodedotjs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Laravel"
                  aria-label="Laravel"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/laravel.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="PHP"
                  aria-label="PHP"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/php.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Flutter"
                  aria-label="Flutter"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/flutter.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Dart"
                  aria-label="Dart"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/dart.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="MariaDB"
                  aria-label="MariaDB"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/mariadb.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="GSAP"
                  aria-label="GSAP"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/gsap.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Git"
                  aria-label="Git"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tech-logos/git.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
              </div>
            </div>
            <div className="technology-detail">
              <p className="technology-category">INTERFACE ENGINEERING</p>
              <p className="technology-description">
                Interactive web experiences, browser logic and connections
                between screens.
              </p>
              <span className="technology-hint">
                HOVER, FOCUS OR TAP TO EXPLORE ↗
              </span>
            </div>
          </section>
          <section
            id="toolkit"
            className="tool-sphere-section"
            aria-labelledby="toolkit-title"
          >
            <div className="ex-kicker">
              <span>06 / THE TOOLKIT</span>
              <span>64 TOOLS · ONE CONNECTED WORLD</span>
            </div>
            <div className="sphere-layout">
              <div className="sphere-copy">
                <p className="eyebrow">DESIGN. CODE. INTELLIGENCE.</p>
                <h2 id="toolkit-title">
                  THE RIGHT TOOLS.
                  <br />
                  <em>IN ORBIT.</em>
                </h2>
                <p>
                  A connected collection of platforms, frameworks and services.
                  Turn the sphere to explore, or find a tool by name.
                </p>
                <label htmlFor="sphere-search">FIND A TOOL</label>
                <input
                  id="sphere-search"
                  type="search"
                  placeholder="Search MySQL, React, AI…"
                  autoComplete="off"
                />
                <label htmlFor="sphere-picker">EXPLORE THE COLLECTION</label>
                <select id="sphere-picker" aria-label="Choose a tool">
                  <option>Loading tools…</option>
                </select>
                <div className="sphere-selected" aria-live="polite">
                  <img alt="" width={44} height={44} />
                  <div>
                    <strong />
                    <p />
                    <a target="_blank" rel="noopener noreferrer">
                      Visit official site ↗
                    </a>
                  </div>
                </div>
                <p className="sphere-count" aria-live="polite">
                  Loading collection…
                </p>
              </div>
              <div className="sphere-interaction">
                <div
                  className="tool-sphere"
                  tabIndex={0}
                  role="group"
                  aria-label="Interactive tool sphere. Use arrow keys to rotate. Enter opens the front tool."
                >
                  <div className="sphere-halo" aria-hidden="true" />
                </div>
                <div className="sphere-controls">
                  <button data-sphere-left aria-label="Rotate tools left">
                    ←
                  </button>
                  <button data-sphere-right aria-label="Rotate tools right">
                    →
                  </button>
                </div>
                <p className="sphere-hint">
                  DRAG TO ROTATE · TAP A LOGO TO EXPLORE
                </p>
              </div>
            </div>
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
