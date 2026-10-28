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
        <title>{data["index"].title}</title>
        <meta name="description" content={data["index"].description} />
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
        <main id="main">
          <div className="chapter-stack home-chapters" data-sticky-stack>
            <section
              className="hero stack-layer"
              data-stack-layer
              aria-labelledby="hero-title"
            >
              <div className="hero-surface" data-stack-surface>
                <canvas
                  className="contour-canvas"
                  data-contour="light"
                  aria-hidden="true"
                />
                <div className="hero-wash" aria-hidden="true" />
                <SiteHeader />
                <div className="hero-identity">
                  <p className="eyebrow hero-enter">
                    INDEPENDENT DIGITAL STUDIO <span className="orange-dot" />
                  </p>
                  <h1 id="hero-title">
                    <span>GO</span>
                    <span>
                      CONNECTIVO<span className="headline-dot">.</span>
                    </span>
                  </h1>
                  <div className="hero-meta hero-enter">
                    <p>
                      <span>01 /</span> Websites &amp; digital experiences
                    </p>
                    <p>
                      <span>02 /</span> Software &amp; mobile products
                    </p>
                    <p>
                      <span>03 /</span> AI &amp; connected systems
                    </p>
                  </div>
                  <p className="hero-summary hero-enter">
                    Good ideas deserve
                    <br /> great execution.
                  </p>
                </div>
                <div className="bali-stage hero-visual" data-bali-stage>
                  <span
                    className="bali-coordinate bali-coordinate-top"
                    aria-hidden="true"
                  >
                    BALI / STUDIO EDITION 01
                  </span>
                  <div className="bali-object" data-bali-object>
                    <img
                      data-bali-image
                      src="/assets/bali-mascot.webp"
                      alt="Meet BALI, Go Connectivo’s black and chrome robot mascot, wearing a tailored suit, orange tie and BALI nameplate."
                      width={1024}
                      height={1536}
                      fetchPriority="high"
                    />
                    <canvas data-bali-canvas aria-hidden="true" />
                  </div>
                  <span
                    className="bali-coordinate bali-coordinate-bottom"
                    aria-hidden="true"
                  >
                    <i /> MOVE TO EXPLORE
                  </span>
                </div>
                <aside
                  className="hero-rail hero-enter"
                  aria-label="Meet BALI and our disciplines"
                >
                  <div className="bracket-panel feature-panel bali-panel">
                    <span className="panel-kicker">
                      DESIGN. BUILD. CONNECT.
                    </span>
                    <h2>
                      YOUR NEXT
                      <br />
                      BIG IDEA.
                    </h2>
                    <p>
                      One team for your website,
                      <br /> software and connected systems.
                    </p>
                    <div className="bali-signature" aria-hidden="true">
                      <span>01</span>
                      <i />
                      <span>STUDIO MASCOT</span>
                    </div>
                    <a className="text-link" href="/studio">
                      Meet the studio{" "}
                      <svg>
                        <use href="#i-up" />
                      </svg>
                    </a>
                  </div>
                  <div className="bracket-panel disciplines-panel">
                    <span className="panel-kicker">BUILT AS ONE</span>
                    <div>
                      <span>
                        <b>WEB</b>
                        <small>EXPERIENCES</small>
                      </span>
                      <span>
                        <b>APP</b>
                        <small>SOFTWARE</small>
                      </span>
                      <span>
                        <b>AI</b>
                        <small>SYSTEMS</small>
                      </span>
                    </div>
                  </div>
                </aside>
                <div className="hero-actions hero-enter">
                  <a className="cut-button" href="/work">
                    Explore our work{" "}
                    <svg>
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                  <div className="hero-action-meta">
                    <span>CREATIVE THINKING.</span>
                    <span>CONNECTED EXECUTION.</span>
                  </div>
                </div>
                <div className="hero-edge-note" aria-hidden="true">
                  SCROLL / DISCOVER / CONNECT
                </div>
              </div>
              <div
                className="stack-shade"
                data-stack-shade
                aria-hidden="true"
              />
            </section>
            <section
              id="connected"
              className="product-showcase"
              aria-labelledby="connection-title"
            >
              <div className="product-top">
                <span>01 / DESIGN. BUILD. CONNECT.</span>
                <span>THREE WAYS TO MOVE FORWARD.</span>
              </div>
              <header className="product-heading">
                <h2 id="connection-title">
                  GOOD IDEAS.
                  <br />
                  <em>REAL EXPERIENCES.</em>
                </h2>
                <div
                  className="product-tabs"
                  role="tablist"
                  aria-label="Explore our capabilities"
                >
                  <button
                    id="cap-web"
                    role="tab"
                    aria-selected="true"
                    aria-controls="panel-web"
                    tabIndex={0}
                    data-cap="web"
                  >
                    <span>01</span> WEB <b>↗</b>
                  </button>
                  <button
                    id="cap-app"
                    role="tab"
                    aria-selected="false"
                    aria-controls="panel-app"
                    tabIndex={-1}
                    data-cap="app"
                  >
                    <span>02</span> APP <b>↗</b>
                  </button>
                  <button
                    id="cap-ai"
                    role="tab"
                    aria-selected="false"
                    aria-controls="panel-ai"
                    tabIndex={-1}
                    data-cap="ai"
                  >
                    <span>03</span> AI <b>↗</b>
                  </button>
                </div>
              </header>
              <div
                id="panel-web"
                className="product-panel"
                role="tabpanel"
                aria-labelledby="cap-web"
              >
                <div className="product-copy">
                  <p className="eyebrow">WEB / DESIGN DIRECTIONS</p>
                  <h3>
                    BUILT TO
                    <br />
                    MAKE YOU LOOK.
                  </h3>
                  <p>
                    Bold landing pages. Clear product stories. Digital
                    experiences with movement, detail and a point of view.
                  </p>
                  <div className="product-tags">
                    <span>Web design</span>
                    <span>Motion &amp; interaction</span>
                    <span>Responsive builds</span>
                  </div>
                  <a className="design-link" href="/work">
                    EXPLORE OUR WORK <span>↗</span>
                  </a>
                </div>
                <div className="product-preview web-gallery">
                  <div className="gallery-toolbar">
                    <span>WEB / INSPIRATION GALLERY</span>
                  </div>
                  <div className="web-gallery-window">
                    <div className="web-gallery-column">
                      <div className="web-gallery-track">
                        <div className="web-gallery-group">
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={0}
                            aria-label="Enlarge Haven design"
                          >
                            <img
                              src="/assets/web-gallery/user-haven.jpg"
                              alt="Haven website design reference"
                              width={735}
                              height={544}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={7}
                            aria-label="Enlarge Medical care design"
                          >
                            <img
                              src="/assets/web-gallery/user-medical.jpg"
                              alt="Medical care website design reference"
                              width={736}
                              height={1328}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={1}
                            aria-label="Enlarge Railroad design"
                          >
                            <img
                              src="/assets/web-gallery/user-railroad.jpg"
                              alt="Railroad website design reference"
                              width={1200}
                              height={776}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={8}
                            aria-label="Enlarge Olivia portfolio design"
                          >
                            <img
                              src="/assets/web-gallery/user-olivia.jpg"
                              alt="Olivia portfolio website design reference"
                              width={1200}
                              height={2133}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={2}
                            aria-label="Enlarge Hydraoo design"
                          >
                            <img
                              src="/assets/web-gallery/user-hydraoo.jpg"
                              alt="Hydraoo website design reference"
                              width={736}
                              height={460}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={9}
                            aria-label="Enlarge MK portfolio design"
                          >
                            <img
                              src="/assets/web-gallery/user-mk.jpg"
                              alt="MK portfolio website design reference"
                              width={736}
                              height={1307}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={3}
                            aria-label="Enlarge Padel Social Club design"
                          >
                            <img
                              src="/assets/web-gallery/user-padel.jpg"
                              alt="Padel Social Club website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={10}
                            aria-label="Enlarge Brutal agency design"
                          >
                            <img
                              src="/assets/web-gallery/user-brutal.jpg"
                              alt="Brutal agency website design reference"
                              width={736}
                              height={1106}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={4}
                            aria-label="Enlarge LawnBuster design"
                          >
                            <img
                              src="/assets/web-gallery/user-lawn.jpg"
                              alt="LawnBuster website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={11}
                            aria-label="Enlarge Glowora skincare design"
                          >
                            <img
                              src="/assets/web-gallery/user-glowora.jpg"
                              alt="Glowora skincare website design reference"
                              width={1055}
                              height={1491}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={5}
                            aria-label="Enlarge BrandLyft design"
                          >
                            <img
                              src="/assets/web-gallery/user-brandlyft.jpg"
                              alt="BrandLyft website design reference"
                              width={1080}
                              height={810}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={6}
                            aria-label="Enlarge Foods design"
                          >
                            <img
                              src="/assets/web-gallery/user-foods.jpg"
                              alt="Foods website design reference"
                              width={735}
                              height={551}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                        </div>
                        <div
                          className="web-gallery-group"
                          aria-hidden="true"
                          inert
                        >
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={0}
                            aria-label="Enlarge Haven design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-haven.jpg"
                              alt="Haven website design reference"
                              width={735}
                              height={544}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={7}
                            aria-label="Enlarge Medical care design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-medical.jpg"
                              alt="Medical care website design reference"
                              width={736}
                              height={1328}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={1}
                            aria-label="Enlarge Railroad design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-railroad.jpg"
                              alt="Railroad website design reference"
                              width={1200}
                              height={776}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={8}
                            aria-label="Enlarge Olivia portfolio design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-olivia.jpg"
                              alt="Olivia portfolio website design reference"
                              width={1200}
                              height={2133}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={2}
                            aria-label="Enlarge Hydraoo design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-hydraoo.jpg"
                              alt="Hydraoo website design reference"
                              width={736}
                              height={460}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={9}
                            aria-label="Enlarge MK portfolio design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-mk.jpg"
                              alt="MK portfolio website design reference"
                              width={736}
                              height={1307}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={3}
                            aria-label="Enlarge Padel Social Club design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-padel.jpg"
                              alt="Padel Social Club website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={10}
                            aria-label="Enlarge Brutal agency design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-brutal.jpg"
                              alt="Brutal agency website design reference"
                              width={736}
                              height={1106}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={4}
                            aria-label="Enlarge LawnBuster design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-lawn.jpg"
                              alt="LawnBuster website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={11}
                            aria-label="Enlarge Glowora skincare design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-glowora.jpg"
                              alt="Glowora skincare website design reference"
                              width={1055}
                              height={1491}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={5}
                            aria-label="Enlarge BrandLyft design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-brandlyft.jpg"
                              alt="BrandLyft website design reference"
                              width={1080}
                              height={810}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={6}
                            aria-label="Enlarge Foods design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-foods.jpg"
                              alt="Foods website design reference"
                              width={735}
                              height={551}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="web-gallery-column">
                      <div className="web-gallery-track">
                        <div className="web-gallery-group">
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={3}
                            aria-label="Enlarge Padel Social Club design"
                          >
                            <img
                              src="/assets/web-gallery/user-padel.jpg"
                              alt="Padel Social Club website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={10}
                            aria-label="Enlarge Brutal agency design"
                          >
                            <img
                              src="/assets/web-gallery/user-brutal.jpg"
                              alt="Brutal agency website design reference"
                              width={736}
                              height={1106}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={4}
                            aria-label="Enlarge LawnBuster design"
                          >
                            <img
                              src="/assets/web-gallery/user-lawn.jpg"
                              alt="LawnBuster website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={11}
                            aria-label="Enlarge Glowora skincare design"
                          >
                            <img
                              src="/assets/web-gallery/user-glowora.jpg"
                              alt="Glowora skincare website design reference"
                              width={1055}
                              height={1491}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={5}
                            aria-label="Enlarge BrandLyft design"
                          >
                            <img
                              src="/assets/web-gallery/user-brandlyft.jpg"
                              alt="BrandLyft website design reference"
                              width={1080}
                              height={810}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={6}
                            aria-label="Enlarge Foods design"
                          >
                            <img
                              src="/assets/web-gallery/user-foods.jpg"
                              alt="Foods website design reference"
                              width={735}
                              height={551}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={0}
                            aria-label="Enlarge Haven design"
                          >
                            <img
                              src="/assets/web-gallery/user-haven.jpg"
                              alt="Haven website design reference"
                              width={735}
                              height={544}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={7}
                            aria-label="Enlarge Medical care design"
                          >
                            <img
                              src="/assets/web-gallery/user-medical.jpg"
                              alt="Medical care website design reference"
                              width={736}
                              height={1328}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={1}
                            aria-label="Enlarge Railroad design"
                          >
                            <img
                              src="/assets/web-gallery/user-railroad.jpg"
                              alt="Railroad website design reference"
                              width={1200}
                              height={776}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={8}
                            aria-label="Enlarge Olivia portfolio design"
                          >
                            <img
                              src="/assets/web-gallery/user-olivia.jpg"
                              alt="Olivia portfolio website design reference"
                              width={1200}
                              height={2133}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={2}
                            aria-label="Enlarge Hydraoo design"
                          >
                            <img
                              src="/assets/web-gallery/user-hydraoo.jpg"
                              alt="Hydraoo website design reference"
                              width={736}
                              height={460}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={9}
                            aria-label="Enlarge MK portfolio design"
                          >
                            <img
                              src="/assets/web-gallery/user-mk.jpg"
                              alt="MK portfolio website design reference"
                              width={736}
                              height={1307}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                        </div>
                        <div
                          className="web-gallery-group"
                          aria-hidden="true"
                          inert
                        >
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={3}
                            aria-label="Enlarge Padel Social Club design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-padel.jpg"
                              alt="Padel Social Club website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={10}
                            aria-label="Enlarge Brutal agency design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-brutal.jpg"
                              alt="Brutal agency website design reference"
                              width={736}
                              height={1106}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={4}
                            aria-label="Enlarge LawnBuster design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-lawn.jpg"
                              alt="LawnBuster website design reference"
                              width={1200}
                              height={2400}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={11}
                            aria-label="Enlarge Glowora skincare design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-glowora.jpg"
                              alt="Glowora skincare website design reference"
                              width={1055}
                              height={1491}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={5}
                            aria-label="Enlarge BrandLyft design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-brandlyft.jpg"
                              alt="BrandLyft website design reference"
                              width={1080}
                              height={810}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={6}
                            aria-label="Enlarge Foods design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-foods.jpg"
                              alt="Foods website design reference"
                              width={735}
                              height={551}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={0}
                            aria-label="Enlarge Haven design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-haven.jpg"
                              alt="Haven website design reference"
                              width={735}
                              height={544}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={7}
                            aria-label="Enlarge Medical care design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-medical.jpg"
                              alt="Medical care website design reference"
                              width={736}
                              height={1328}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={1}
                            aria-label="Enlarge Railroad design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-railroad.jpg"
                              alt="Railroad website design reference"
                              width={1200}
                              height={776}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={8}
                            aria-label="Enlarge Olivia portfolio design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-olivia.jpg"
                              alt="Olivia portfolio website design reference"
                              width={1200}
                              height={2133}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={2}
                            aria-label="Enlarge Hydraoo design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-hydraoo.jpg"
                              alt="Hydraoo website design reference"
                              width={736}
                              height={460}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                          <button
                            type="button"
                            className="web-gallery-card"
                            data-gallery-source={9}
                            aria-label="Enlarge MK portfolio design"
                            tabIndex={-1}
                          >
                            <img
                              src="/assets/web-gallery/user-mk.jpg"
                              alt="MK portfolio website design reference"
                              width={736}
                              height={1307}
                              loading="eager"
                              decoding="async"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="preview-disclaimer">
                    DESIGN EXPLORATIONS · TAP TO VIEW FULL SIZE
                  </div>
                </div>
              </div>
              <div
                id="panel-app"
                className="product-panel"
                role="tabpanel"
                aria-labelledby="cap-app"
                hidden
              >
                <div className="product-copy">
                  <p className="eyebrow">APP / MOBILE EXPERIENCES</p>
                  <h3>
                    EVERYDAY TASKS.
                    <br />
                    THOUGHTFULLY DESIGNED.
                  </h3>
                  <p>
                    From shopping and payments to travel and delivery. Explore
                    mobile interfaces built around clear journeys, useful
                    details and effortless next steps.
                  </p>
                  <div className="product-tags">
                    <span>Mobile app design</span>
                    <span>E-commerce</span>
                    <span>Product experience</span>
                  </div>
                  <a className="design-link" href="/expertise">
                    EXPLORE APP CAPABILITIES <span>↗</span>
                  </a>
                </div>
                <div className="product-preview app-gallery">
                  <div className="gallery-toolbar">
                    <span>APP / DESIGN GALLERY</span>
                  </div>
                  <div className="app-gallery-window">
                    <div className="app-gallery-track">
                      <div className="app-gallery-group">
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Fashion shopping"
                          aria-label="Enlarge Fashion shopping design"
                        >
                          <img
                            src="/assets/app-fashion-reference.jpg"
                            alt="Fashion shopping app design reference"
                            width={736}
                            height={552}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Delivery & tracking"
                          aria-label="Enlarge Delivery & tracking design"
                        >
                          <img
                            src="/assets/app-logistics.jpg"
                            alt="Delivery & tracking app design reference"
                            width={735}
                            height={549}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Personal finance"
                          aria-label="Enlarge Personal finance design"
                        >
                          <img
                            src="/assets/app-finance.jpg"
                            alt="Personal finance app design reference"
                            width={1199}
                            height={901}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Flight booking"
                          aria-label="Enlarge Flight booking design"
                        >
                          <img
                            src="/assets/app-flights.jpg"
                            alt="Flight booking app design reference"
                            width={1200}
                            height={900}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Sneaker shopping"
                          aria-label="Enlarge Sneaker shopping design"
                        >
                          <img
                            src="/assets/app-sneakers.jpg"
                            alt="Sneaker shopping app design reference"
                            width={1200}
                            height={900}
                            decoding="async"
                          />
                        </button>
                      </div>
                      <div
                        className="app-gallery-group"
                        aria-hidden="true"
                        inert
                      >
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Fashion shopping"
                          aria-label="Enlarge Fashion shopping design"
                          tabIndex={-1}
                        >
                          <img
                            src="/assets/app-fashion-reference.jpg"
                            alt="Fashion shopping app design reference"
                            width={736}
                            height={552}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Delivery & tracking"
                          aria-label="Enlarge Delivery & tracking design"
                          tabIndex={-1}
                        >
                          <img
                            src="/assets/app-logistics.jpg"
                            alt="Delivery & tracking app design reference"
                            width={735}
                            height={549}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Personal finance"
                          aria-label="Enlarge Personal finance design"
                          tabIndex={-1}
                        >
                          <img
                            src="/assets/app-finance.jpg"
                            alt="Personal finance app design reference"
                            width={1199}
                            height={901}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Flight booking"
                          aria-label="Enlarge Flight booking design"
                          tabIndex={-1}
                        >
                          <img
                            src="/assets/app-flights.jpg"
                            alt="Flight booking app design reference"
                            width={1200}
                            height={900}
                            decoding="async"
                          />
                        </button>
                        <button
                          type="button"
                          className="app-gallery-card"
                          data-app-art="Sneaker shopping"
                          aria-label="Enlarge Sneaker shopping design"
                          tabIndex={-1}
                        >
                          <img
                            src="/assets/app-sneakers.jpg"
                            alt="Sneaker shopping app design reference"
                            width={1200}
                            height={900}
                            decoding="async"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="preview-disclaimer">
                    5 APP DESIGN REFERENCES · TAP TO VIEW FULL SIZE
                  </div>
                </div>
              </div>
              <div
                id="panel-ai"
                className="product-panel"
                role="tabpanel"
                aria-labelledby="cap-ai"
                hidden
              >
                <div className="product-copy">
                  <p className="eyebrow">AI / KNOWLEDGE &amp; AUTOMATION</p>
                  <h3>
                    LESS BUSYWORK.
                    <br />
                    MORE POSSIBILITY.
                  </h3>
                  <p>
                    Connect the work between your tools. Find answers in your
                    knowledge. Turn conversations into useful next steps. Try
                    three AI experiences below.
                  </p>
                  <div className="product-tags">
                    <span>RAG &amp; knowledge</span>
                    <span>AI assistants</span>
                    <span>Automation</span>
                  </div>
                  <a className="design-link" href="/expertise#ai-solutions">
                    EXPLORE AI CAPABILITIES <span>↗</span>
                  </a>
                </div>
                <div className="product-preview ai-studio">
                  <div className="ai-studio-top">
                    <span>
                      <i /> CONNECTIVO / AI STUDIO
                    </span>
                    <small>INTERACTIVE DEMO</small>
                  </div>
                  <div
                    className="ai-modes"
                    role="group"
                    aria-label="Choose AI demo"
                  >
                    <button data-ai-mode="automation" aria-pressed="true">
                      Automation
                    </button>
                    <button data-ai-mode="rag" aria-pressed="false">
                      Knowledge / RAG
                    </button>
                    <button data-ai-mode="voice" aria-pressed="false">
                      Voice AI
                    </button>
                  </div>
                  <div className="ai-canvas">
                    <div className="ai-input">
                      <span data-ai-input-label />
                      <p data-ai-input />
                    </div>
                    <div className="ai-network" aria-hidden="true">
                      <div className="ai-node">
                        <b>↗</b>
                        <span data-node-label />
                      </div>
                      <i />
                      <div className="ai-core">
                        ✳<small>CONNECTIVO AI</small>
                      </div>
                      <i />
                      <div className="ai-node">
                        <b>✓</b>
                        <span data-node-label />
                      </div>
                    </div>
                    <div className="ai-wave" aria-hidden="true">
                      <i
                        style={
                          {
                            "--h": "10px",
                            "--delay": "0s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "29px",
                            "--delay": "0.07s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "48px",
                            "--delay": "0.14s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "28px",
                            "--delay": "0.21000000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "47px",
                            "--delay": "0.28s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "27px",
                            "--delay": "0.35000000000000003s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "46px",
                            "--delay": "0.42000000000000004s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "26px",
                            "--delay": "0.49000000000000005s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "45px",
                            "--delay": "0.56s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "25px",
                            "--delay": "0.6300000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "44px",
                            "--delay": "0.7000000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "24px",
                            "--delay": "0.77s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "43px",
                            "--delay": "0.8400000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "23px",
                            "--delay": "0.9100000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "42px",
                            "--delay": "0.9800000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "22px",
                            "--delay": "1.05s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "41px",
                            "--delay": "1.12s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "21px",
                            "--delay": "1.1900000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "40px",
                            "--delay": "1.2600000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "20px",
                            "--delay": "1.33s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "39px",
                            "--delay": "1.4000000000000001s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "19px",
                            "--delay": "1.4700000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "38px",
                            "--delay": "1.54s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "18px",
                            "--delay": "1.61s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "37px",
                            "--delay": "1.6800000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "17px",
                            "--delay": "1.7500000000000002s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "36px",
                            "--delay": "1.8200000000000003s",
                          } as React.CSSProperties
                        }
                      />
                      <i
                        style={
                          {
                            "--h": "16px",
                            "--delay": "1.8900000000000001s",
                          } as React.CSSProperties
                        }
                      />
                    </div>
                    <div className="ai-result" aria-live="polite">
                      <span data-ai-result-label />
                      <p data-ai-result />
                      <small data-ai-source />
                    </div>
                  </div>
                  <div className="ai-controls">
                    <span data-ai-state>Ready to run</span>
                    <button data-ai-play>Run automation ↗</button>
                  </div>
                  <div className="preview-disclaimer">
                    ILLUSTRATIVE DEMOS · SAMPLE DATA · NO LIVE CALLS OR AI
                    REQUESTS
                  </div>
                </div>
              </div>
            </section>
          </div>
          <section
            id="home-visuals"
            className="image-stream"
            aria-labelledby="stream-title"
          >
            <div className="stream-content">
              <div>
                <p className="eyebrow">UI / UX — VISUAL EXPLORATION</p>
                <h2 id="stream-title">
                  YOUR PRODUCT.
                  <br />
                  FRONT AND CENTRE.
                </h2>
              </div>
              <p>
                Visual exploration, interface design and digital experiences.
                Discover the work below.
              </p>
            </div>
          </section>
          <section
            className="home-expertise designed-section"
            id="home-expertise"
          >
            <div className="design-kicker">
              <span>02 / CONNECTED EXPERTISE</span>
              <span>FOUR DISCIPLINES. ONE TEAM.</span>
            </div>
            <div className="design-heading">
              <h2>
                EVERY PART.
                <br />
                <em>CONNECTED.</em>
              </h2>
              <div>
                <p>
                  From the first impression to the systems behind it. We design
                  and build the whole experience.
                </p>
                <a className="design-link" href="/expertise">
                  EXPLORE OUR EXPERTISE <span>↗</span>
                </a>
              </div>
            </div>
            <div className="service-deck expertise-links">
              <a className="service-tile" href="/expertise">
                <div className="tile-top">
                  <span>01</span>
                  <span>↗</span>
                </div>
                <div className="service-art art-web" aria-hidden="true">
                  <div className="mini-browser">
                    <i />
                    <strong>
                      MAKE
                      <br />
                      AN IMPACT.
                    </strong>
                    <b>↗</b>
                  </div>
                </div>
                <small>WEBSITES / E-COMMERCE</small>
                <h3>Web experiences</h3>
                <p>
                  Distinctive websites. Clear journeys. A presence that feels
                  like you.
                </p>
              </a>
              <a className="service-tile" href="/expertise">
                <div className="tile-top">
                  <span>02</span>
                  <span>↗</span>
                </div>
                <div className="service-art art-software" aria-hidden="true">
                  <div className="mini-dashboard">
                    <i />
                    <div>
                      <b />
                      <b />
                      <b />
                      <b />
                    </div>
                    <span />
                  </div>
                </div>
                <small>PLATFORMS / DASHBOARDS</small>
                <h3>Custom software</h3>
                <p>
                  Bring your people, data and daily decisions into one connected
                  system.
                </p>
              </a>
              <a className="service-tile" href="/expertise">
                <div className="tile-top">
                  <span>03</span>
                  <span>↗</span>
                </div>
                <div className="service-art art-mobile" aria-hidden="true">
                  <div className="mini-phone">
                    <i />
                    <strong>GO.</strong>
                    <span>↗</span>
                  </div>
                  <div className="phone-orbit" />
                </div>
                <small>IOS / ANDROID</small>
                <h3>Mobile products</h3>
                <p>
                  Useful, intuitive experiences made for life beyond the
                  desktop.
                </p>
              </a>
              <a className="service-tile" href="/expertise">
                <div className="tile-top">
                  <span>04</span>
                  <span>↗</span>
                </div>
                <div className="service-art art-ai" aria-hidden="true">
                  <div className="mini-network">
                    <i />
                    <i />
                    <b>✳</b>
                    <i />
                    <i />
                  </div>
                </div>
                <small>INTEGRATIONS / WORKFLOWS</small>
                <h3>AI &amp; automation</h3>
                <p>
                  Connect the repetitive steps. Give your team room for better
                  work.
                </p>
              </a>
            </div>
            <div className="design-baseline">
              <span>STRATEGY → DESIGN → DEVELOPMENT</span>
              <span>BUILT TO WORK TOGETHER ↗</span>
            </div>
          </section>
          <section
            className="editorial-content designed-section chapter-options"
            id="next-chapter"
          >
            <div className="design-kicker">
              <span>03 / YOUR NEXT MOVE</span>
              <span>START WITH WHAT MATTERS.</span>
            </div>
            <div className="design-heading">
              <h2>
                WHAT COMES
                <br />
                <em>NEXT FOR YOU?</em>
              </h2>
              <p>
                A new presence. A smoother operation. A better product.
                <br />
                Find your starting point—we’ll help connect the rest.
              </p>
            </div>
            <div className="editorial-grid chapter-deck">
              <a className="chapter-card" href="/contact">
                <div className="chapter-card-top">
                  <span>REIMAGINE</span>
                  <b>↗</b>
                </div>
                <div className="chapter-symbol" aria-hidden="true">
                  <span>01</span>
                  <i className="symbol-frame" />
                </div>
                <h3>
                  A stronger
                  <br />
                  digital presence.
                </h3>
                <p>
                  Your business has evolved. Let’s bring your website up to
                  speed with a clearer story, sharper design and a journey that
                  moves people forward.
                </p>
                <div className="chapter-tags">
                  <span>BRAND EXPERIENCE</span>
                  <span>WEB DESIGN</span>
                </div>
              </a>
              <a className="chapter-card" href="/contact">
                <div className="chapter-card-top">
                  <span>SIMPLIFY</span>
                  <b>↗</b>
                </div>
                <div className="chapter-symbol" aria-hidden="true">
                  <span>02</span>
                  <i className="symbol-grid" />
                </div>
                <h3>
                  A better way
                  <br />
                  to work.
                </h3>
                <p>
                  Replace disconnected spreadsheets and repeated steps with
                  focused dashboards, useful integrations and workflows built
                  around your team.
                </p>
                <div className="chapter-tags">
                  <span>SOFTWARE</span>
                  <span>AUTOMATION</span>
                </div>
              </a>
              <a className="chapter-card" href="/contact">
                <div className="chapter-card-top">
                  <span>EVOLVE</span>
                  <b>↗</b>
                </div>
                <div className="chapter-symbol" aria-hidden="true">
                  <span>03</span>
                  <i className="symbol-rise">↗</i>
                </div>
                <h3>
                  A good product.
                  <br />
                  Made better.
                </h3>
                <p>
                  Build on what works. Improve the journeys, extend to mobile or
                  connect a new service—with a clear plan for the next version.
                </p>
                <div className="chapter-tags">
                  <span>PRODUCT UX</span>
                  <span>MOBILE</span>
                </div>
              </a>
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
                  data-tech-name="Anthropic"
                  aria-label="Anthropic"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/anthropic.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Claude"
                  aria-label="Claude"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/claude.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Gemini"
                  aria-label="Gemini"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/googlegemini.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Hugging Face"
                  aria-label="Hugging Face"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/huggingface.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Ollama"
                  aria-label="Ollama"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/ollama.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="LangChain"
                  aria-label="LangChain"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/langchain.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="LangGraph"
                  aria-label="LangGraph"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/langgraph.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Mistral AI"
                  aria-label="Mistral AI"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/mistralai.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Perplexity"
                  aria-label="Perplexity"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/perplexity.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="n8n"
                  aria-label="n8n"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/n8n.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Make"
                  aria-label="Make"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/make.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Zapier"
                  aria-label="Zapier"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/zapier.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Apache Airflow"
                  aria-label="Apache Airflow"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/apacheairflow.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Node-RED"
                  aria-label="Node-RED"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/nodered.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Temporal"
                  aria-label="Temporal"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/temporal.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="ElevenLabs"
                  aria-label="ElevenLabs"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/elevenlabs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Deepgram"
                  aria-label="Deepgram"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/deepgram.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="LiveKit"
                  aria-label="LiveKit"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/livekit.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="WordPress"
                  aria-label="WordPress"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/wordpress.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="WooCommerce"
                  aria-label="WooCommerce"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/woocommerce.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Elementor"
                  aria-label="Elementor"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/elementor.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Webflow"
                  aria-label="Webflow"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/webflow.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Framer"
                  aria-label="Framer"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/framer.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Shopify"
                  aria-label="Shopify"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/shopify.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Ghost"
                  aria-label="Ghost"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/ghost.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Strapi"
                  aria-label="Strapi"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/strapi.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Directus"
                  aria-label="Directus"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/directus.svg"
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
                    src="/assets/tool-logos/react.svg"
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
                    src="/assets/tool-logos/nextdotjs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Vue.js"
                  aria-label="Vue.js"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/vuedotjs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Angular"
                  aria-label="Angular"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/angular.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Svelte"
                  aria-label="Svelte"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/svelte.svg"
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
                    src="/assets/tool-logos/typescript.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Tailwind CSS"
                  aria-label="Tailwind CSS"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/tailwindcss.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Astro"
                  aria-label="Astro"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/astro.svg"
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
                    src="/assets/tool-logos/javascript.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="SQL"
                  aria-label="SQL"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/sql.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="MySQL"
                  aria-label="MySQL"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/mysql.svg"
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
                    src="/assets/tool-logos/nodedotjs.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Python"
                  aria-label="Python"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/python.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="FastAPI"
                  aria-label="FastAPI"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/fastapi.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Django"
                  aria-label="Django"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/django.svg"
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
                    src="/assets/tool-logos/laravel.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="PostgreSQL"
                  aria-label="PostgreSQL"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/postgresql.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="MongoDB"
                  aria-label="MongoDB"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/mongodb.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Redis"
                  aria-label="Redis"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/redis.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Supabase"
                  aria-label="Supabase"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/supabase.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Qdrant"
                  aria-label="Qdrant"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/qdrant.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Docker"
                  aria-label="Docker"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/docker.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Kubernetes"
                  aria-label="Kubernetes"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/kubernetes.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Vercel"
                  aria-label="Vercel"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/vercel.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Netlify"
                  aria-label="Netlify"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/netlify.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Cloudflare"
                  aria-label="Cloudflare"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/cloudflare.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="DigitalOcean"
                  aria-label="DigitalOcean"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/digitalocean.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Railway"
                  aria-label="Railway"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/railway.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="GitHub"
                  aria-label="GitHub"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/github.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Figma"
                  aria-label="Figma"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/figma.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Penpot"
                  aria-label="Penpot"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/penpot.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Blender"
                  aria-label="Blender"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/blender.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Sketch"
                  aria-label="Sketch"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/sketch.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Storybook"
                  aria-label="Storybook"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/storybook.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Postman"
                  aria-label="Postman"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/postman.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Vitest"
                  aria-label="Vitest"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/vitest.svg"
                    alt=""
                    width={40}
                    height={40}
                  />
                </button>
                <button
                  className="technology-card"
                  data-tech-name="Cypress"
                  aria-label="Cypress"
                  aria-pressed="false"
                >
                  <img
                    className="technology-logo"
                    src="/assets/tool-logos/cypress.svg"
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
          <section className="home-studio designed-section" id="home-studio">
            <div className="design-kicker">
              <span>05 / THE PEOPLE BEHIND THE BUILD</span>
              <span>GO CONNECTIVO</span>
            </div>
            <div className="studio-card-intro">
              <div>
                <span className="studio-small">
                  ONE TEAM. FROM IDEA TO LAUNCH.
                </span>
                <h2>
                  YOUR IDEA.
                  <br />
                  <em>OUR NEXT BUILD.</em>
                </h2>
              </div>
              <div>
                <p>
                  From the first conversation to a product people can use.
                  Here’s how we bring your website, app or connected system to
                  life.
                </p>
                <a className="design-link" href="/studio">
                  MEET YOUR DIGITAL TEAM <span>↗</span>
                </a>
              </div>
            </div>
            <div className="studio-service-cards">
              {[
                {
                  number: "01",
                  title: "A clear plan.",
                  text: "Define the problem, understand your users and agree on the first milestone.",
                  tag: "SCOPE / USER JOURNEYS",
                  shape: "plan",
                },
                {
                  number: "02",
                  title: "Design you can explore.",
                  text: "See the screens and try the interactions before development begins.",
                  tag: "UI / UX / PROTOTYPE",
                  shape: "design",
                },
                {
                  number: "03",
                  title: "Ready for the real world.",
                  text: "Build, connect and test your product. Launch with a clear handover.",
                  tag: "BUILD / TEST / LAUNCH",
                  shape: "build",
                },
              ].map((card) => (
                <article
                  className={"studio-service-card card-" + card.shape}
                  key={card.number}
                >
                  <div className="service-card-top">
                    <span>{card.number}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <small>{card.tag}</small>
                  <div
                    className={"service-card-art art-" + card.shape}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 240 112"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      {card.shape === "plan" ? (
                        <>
                          <rect x="42" y="10" width="156" height="94" rx="8" />
                          <rect
                            x="88"
                            y="4"
                            width="64"
                            height="16"
                            rx="5"
                            fill="var(--visual-bg)"
                          />
                          <path d="m58 39 5 5 10-12m-15 31 5 5 10-12m-15 31 5 5 10-12M87 40h90M87 64h69M87 88h82" />
                        </>
                      ) : card.shape === "design" ? (
                        <>
                          <rect x="20" y="10" width="178" height="92" rx="7" />
                          <path d="M20 29h178M29 20h4m7 0h4m7 0h4" />
                          <rect x="32" y="41" width="49" height="49" rx="4" />
                          <path d="M93 46h83M93 57h60M93 70h43" />
                          <rect
                            x="151"
                            y="51"
                            width="65"
                            height="57"
                            rx="5"
                            fill="var(--visual-bg)"
                          />
                          <path d="m169 68 25 12-13 4-6 12z" />
                        </>
                      ) : (
                        <>
                          <rect x="20" y="13" width="136" height="86" rx="7" />
                          <path d="M20 32h136m-103 17-12 13 12 13m47-26 12 13-12 13M83 45 70 79" />
                          <circle
                            cx="183"
                            cy="63"
                            r="36"
                            fill="var(--visual-bg)"
                          />
                          <path d="m164 62 13 13 26-27M168 109h30" />
                        </>
                      )}
                    </svg>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section
            className="testimonials-marquee"
            id="testimonials"
            aria-labelledby="testimonials-title"
          >
            <div className="tm-heading">
              <p className="tm-eyebrow">TESTIMONIALS / DESIGN PREVIEW</p>
              <h2 id="testimonials-title">
                Good words.
                <br />
                <em>Great connections.</em>
              </h2>
              <p>
                Design preview with sample reviews, fictional names and stock
                portraits. Real client feedback will replace these before
                publishing.
              </p>
            </div>
            <div className="tm-rows">
              <div className="tm-row">
                <div className="tm-group">
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-1.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sarah Mitchell</strong>
                        <span>Product Designer</span>
                      </div>
                      <p>
                        The attention to detail is incredible. Every interaction
                        feels polished and intentional. My clients are always
                        impressed with the final results.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-2.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>David Chen</strong>
                        <span>Frontend Developer</span>
                      </div>
                      <p>
                        Best component library I've used. Clean code, great
                        performance, and the documentation actually makes sense.
                        Saved me weeks of development time.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-3.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Maria Santos</strong>
                        <span>Creative Director</span>
                      </div>
                      <p>
                        Finally found a tool that bridges the gap between design
                        and development. The animations are smooth and the
                        customization options are endless.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-4.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>James Anderson</strong>
                        <span>Full Stack Engineer</span>
                      </div>
                      <p>
                        Integration was seamless. No bloat, no unnecessary
                        dependencies. Just clean, performant components that
                        work exactly as expected.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-5.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Priya Sharma</strong>
                        <span>UI/UX Designer</span>
                      </div>
                      <p>
                        The design system is thoughtfully crafted. Every
                        component feels cohesive and the accessibility features
                        are built-in from the start.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-6.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Alex Turner</strong>
                        <span>Tech Lead</span>
                      </div>
                      <p>
                        Our team productivity doubled after switching. The
                        components are reliable, well-tested, and the support
                        has been exceptional.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-1.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sarah Mitchell</strong>
                        <span>Product Designer</span>
                      </div>
                      <p>
                        The attention to detail is incredible. Every interaction
                        feels polished and intentional. My clients are always
                        impressed with the final results.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-2.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>David Chen</strong>
                        <span>Frontend Developer</span>
                      </div>
                      <p>
                        Best component library I've used. Clean code, great
                        performance, and the documentation actually makes sense.
                        Saved me weeks of development time.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-3.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Maria Santos</strong>
                        <span>Creative Director</span>
                      </div>
                      <p>
                        Finally found a tool that bridges the gap between design
                        and development. The animations are smooth and the
                        customization options are endless.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-4.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>James Anderson</strong>
                        <span>Full Stack Engineer</span>
                      </div>
                      <p>
                        Integration was seamless. No bloat, no unnecessary
                        dependencies. Just clean, performant components that
                        work exactly as expected.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-5.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Priya Sharma</strong>
                        <span>UI/UX Designer</span>
                      </div>
                      <p>
                        The design system is thoughtfully crafted. Every
                        component feels cohesive and the accessibility features
                        are built-in from the start.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-6.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Alex Turner</strong>
                        <span>Tech Lead</span>
                      </div>
                      <p>
                        Our team productivity doubled after switching. The
                        components are reliable, well-tested, and the support
                        has been exceptional.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-1.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sarah Mitchell</strong>
                        <span>Product Designer</span>
                      </div>
                      <p>
                        The attention to detail is incredible. Every interaction
                        feels polished and intentional. My clients are always
                        impressed with the final results.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-2.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>David Chen</strong>
                        <span>Frontend Developer</span>
                      </div>
                      <p>
                        Best component library I've used. Clean code, great
                        performance, and the documentation actually makes sense.
                        Saved me weeks of development time.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-3.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Maria Santos</strong>
                        <span>Creative Director</span>
                      </div>
                      <p>
                        Finally found a tool that bridges the gap between design
                        and development. The animations are smooth and the
                        customization options are endless.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-4.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>James Anderson</strong>
                        <span>Full Stack Engineer</span>
                      </div>
                      <p>
                        Integration was seamless. No bloat, no unnecessary
                        dependencies. Just clean, performant components that
                        work exactly as expected.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-5.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Priya Sharma</strong>
                        <span>UI/UX Designer</span>
                      </div>
                      <p>
                        The design system is thoughtfully crafted. Every
                        component feels cohesive and the accessibility features
                        are built-in from the start.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-6.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Alex Turner</strong>
                        <span>Tech Lead</span>
                      </div>
                      <p>
                        Our team productivity doubled after switching. The
                        components are reliable, well-tested, and the support
                        has been exceptional.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
              <div className="tm-row tm-reverse">
                <div className="tm-group">
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-7.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Emma Williams</strong>
                        <span>Startup Founder</span>
                      </div>
                      <p>
                        Helped us launch our MVP in record time. The quality is
                        top-notch and it scales beautifully as our product
                        grows.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-8.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ryan Martinez</strong>
                        <span>Software Architect</span>
                      </div>
                      <p>
                        Impressed by the architecture. The components are
                        modular, maintainable, and integrate perfectly with our
                        existing tech stack.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-9.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Olivia Brooks</strong>
                        <span>Product Manager</span>
                      </div>
                      <p>
                        The details make a difference. A clear structure and
                        thoughtful interactions give the whole experience a
                        sense of purpose.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-10.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Nora Bennett</strong>
                        <span>Design Lead</span>
                      </div>
                      <p>
                        A clean interface makes everyday tasks feel easier. The
                        experience is simple to understand and comfortable to
                        use.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-11.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ella Cole</strong>
                        <span>Creative Strategist</span>
                      </div>
                      <p>
                        The visual direction feels consistent from the first
                        screen to the last. Everything belongs to the same
                        story.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-12.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Lucas Reed</strong>
                        <span>Founder</span>
                      </div>
                      <p>
                        What stands out is the balance between character and
                        clarity. The design is expressive without getting in the
                        way.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-7.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Emma Williams</strong>
                        <span>Startup Founder</span>
                      </div>
                      <p>
                        Helped us launch our MVP in record time. The quality is
                        top-notch and it scales beautifully as our product
                        grows.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-8.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ryan Martinez</strong>
                        <span>Software Architect</span>
                      </div>
                      <p>
                        Impressed by the architecture. The components are
                        modular, maintainable, and integrate perfectly with our
                        existing tech stack.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-9.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Olivia Brooks</strong>
                        <span>Product Manager</span>
                      </div>
                      <p>
                        The details make a difference. A clear structure and
                        thoughtful interactions give the whole experience a
                        sense of purpose.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-10.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Nora Bennett</strong>
                        <span>Design Lead</span>
                      </div>
                      <p>
                        A clean interface makes everyday tasks feel easier. The
                        experience is simple to understand and comfortable to
                        use.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-11.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ella Cole</strong>
                        <span>Creative Strategist</span>
                      </div>
                      <p>
                        The visual direction feels consistent from the first
                        screen to the last. Everything belongs to the same
                        story.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-12.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Lucas Reed</strong>
                        <span>Founder</span>
                      </div>
                      <p>
                        What stands out is the balance between character and
                        clarity. The design is expressive without getting in the
                        way.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-7.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Emma Williams</strong>
                        <span>Startup Founder</span>
                      </div>
                      <p>
                        Helped us launch our MVP in record time. The quality is
                        top-notch and it scales beautifully as our product
                        grows.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-8.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ryan Martinez</strong>
                        <span>Software Architect</span>
                      </div>
                      <p>
                        Impressed by the architecture. The components are
                        modular, maintainable, and integrate perfectly with our
                        existing tech stack.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-9.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Olivia Brooks</strong>
                        <span>Product Manager</span>
                      </div>
                      <p>
                        The details make a difference. A clear structure and
                        thoughtful interactions give the whole experience a
                        sense of purpose.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-10.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Nora Bennett</strong>
                        <span>Design Lead</span>
                      </div>
                      <p>
                        A clean interface makes everyday tasks feel easier. The
                        experience is simple to understand and comfortable to
                        use.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-11.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Ella Cole</strong>
                        <span>Creative Strategist</span>
                      </div>
                      <p>
                        The visual direction feels consistent from the first
                        screen to the last. Everything belongs to the same
                        story.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-12.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Lucas Reed</strong>
                        <span>Founder</span>
                      </div>
                      <p>
                        What stands out is the balance between character and
                        clarity. The design is expressive without getting in the
                        way.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
              <div className="tm-row">
                <div className="tm-group">
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-13.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Danielle Hayes</strong>
                        <span>Product Lead</span>
                      </div>
                      <p>
                        The workflow feels connected. Moving between tasks is
                        natural, and important information is easy to find.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-14.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Oliver Grant</strong>
                        <span>Engineering Lead</span>
                      </div>
                      <p>
                        Thoughtful components and clear navigation make a strong
                        foundation for a product that can grow.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-15.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Samantha Parker</strong>
                        <span>Brand Designer</span>
                      </div>
                      <p>
                        Small touches bring the design to life. The motion
                        supports the content and makes the experience feel
                        considered.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-16.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Mason Ellis</strong>
                        <span>UX Researcher</span>
                      </div>
                      <p>
                        The layout puts the right information in front of you.
                        It is easy to follow, even on a smaller screen.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-17.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sophie Morgan</strong>
                        <span>Marketing Lead</span>
                      </div>
                      <p>
                        There is a clear sense of direction throughout.
                        Typography, spacing and interactions all work together.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-18.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Chloe Walker</strong>
                        <span>Studio Director</span>
                      </div>
                      <p>
                        A focused approach to the experience helps turn a
                        complex idea into something people can understand.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-13.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Danielle Hayes</strong>
                        <span>Product Lead</span>
                      </div>
                      <p>
                        The workflow feels connected. Moving between tasks is
                        natural, and important information is easy to find.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-14.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Oliver Grant</strong>
                        <span>Engineering Lead</span>
                      </div>
                      <p>
                        Thoughtful components and clear navigation make a strong
                        foundation for a product that can grow.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-15.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Samantha Parker</strong>
                        <span>Brand Designer</span>
                      </div>
                      <p>
                        Small touches bring the design to life. The motion
                        supports the content and makes the experience feel
                        considered.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-16.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Mason Ellis</strong>
                        <span>UX Researcher</span>
                      </div>
                      <p>
                        The layout puts the right information in front of you.
                        It is easy to follow, even on a smaller screen.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-17.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sophie Morgan</strong>
                        <span>Marketing Lead</span>
                      </div>
                      <p>
                        There is a clear sense of direction throughout.
                        Typography, spacing and interactions all work together.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-18.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Chloe Walker</strong>
                        <span>Studio Director</span>
                      </div>
                      <p>
                        A focused approach to the experience helps turn a
                        complex idea into something people can understand.
                      </p>
                    </div>
                  </article>
                </div>
                <div className="tm-group" aria-hidden="true" inert>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-13.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Danielle Hayes</strong>
                        <span>Product Lead</span>
                      </div>
                      <p>
                        The workflow feels connected. Moving between tasks is
                        natural, and important information is easy to find.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-14.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Oliver Grant</strong>
                        <span>Engineering Lead</span>
                      </div>
                      <p>
                        Thoughtful components and clear navigation make a strong
                        foundation for a product that can grow.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-15.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Samantha Parker</strong>
                        <span>Brand Designer</span>
                      </div>
                      <p>
                        Small touches bring the design to life. The motion
                        supports the content and makes the experience feel
                        considered.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-16.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Mason Ellis</strong>
                        <span>UX Researcher</span>
                      </div>
                      <p>
                        The layout puts the right information in front of you.
                        It is easy to follow, even on a smaller screen.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-17.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Sophie Morgan</strong>
                        <span>Marketing Lead</span>
                      </div>
                      <p>
                        There is a clear sense of direction throughout.
                        Typography, spacing and interactions all work together.
                      </p>
                    </div>
                  </article>
                  <article className="tm-card">
                    <img
                      src="/assets/review-portraits/portrait-18.jpg"
                      alt=""
                      width={48}
                      height={48}
                      loading="eager"
                    />
                    <div>
                      <div className="tm-person">
                        <strong>Chloe Walker</strong>
                        <span>Studio Director</span>
                      </div>
                      <p>
                        A focused approach to the experience helps turn a
                        complex idea into something people can understand.
                      </p>
                    </div>
                  </article>
                </div>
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
