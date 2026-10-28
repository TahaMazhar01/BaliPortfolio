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
          <section className="page-intro">
            <p className="eyebrow">03 / GO CONNECTIVO</p>
            <h1>
              GOOD QUESTIONS.
              <br />
              <span>GREAT BUILDS.</span>
            </h1>
            <p className="intro-copy">
              We’re Go Connectivo. A digital studio connecting thoughtful design
              with practical engineering.
            </p>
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
          <section
            className="process-section"
            id="process"
            aria-labelledby="process-title"
          >
            <div className="process-heading">
              <p className="eyebrow">05 / THE WAY FORWARD</p>
              <h2 id="process-title">
                FROM A CONVERSATION
                <br />
                TO SOMETHING REAL.
              </h2>
              <p>
                Four clear steps.
                <br /> One shared direction.
              </p>
            </div>
            <div className="process-grid">
              <article className="process-step reveal">
                <span className="process-number">01</span>
                <div className="process-line">
                  <i />
                </div>
                <h3>DISCOVER</h3>
                <p>
                  The right questions.
                  <br /> A focused brief.
                </p>
                <span>YOUR IDEA, UNDERSTOOD.</span>
              </article>
              <article className="process-step reveal">
                <span className="process-number">02</span>
                <div className="process-line">
                  <i />
                </div>
                <h3>DESIGN</h3>
                <p>
                  The flows, the feeling.
                  <br /> A direction you can see.
                </p>
                <span>YOUR EXPERIENCE, SHAPED.</span>
              </article>
              <article className="process-step reveal">
                <span className="process-number">03</span>
                <div className="process-line">
                  <i />
                </div>
                <h3>DEVELOP</h3>
                <p>
                  Working code.
                  <br /> Considered details.
                </p>
                <span>YOUR PRODUCT, CONNECTED.</span>
              </article>
              <article className="process-step reveal">
                <span className="process-number">04</span>
                <div className="process-line">
                  <i />
                </div>
                <h3>LAUNCH</h3>
                <p>
                  Out in the world.
                  <br /> Ready for what’s next.
                </p>
                <span>YOUR NEXT CHAPTER.</span>
              </article>
            </div>
          </section>
          <section className="faq-section" aria-labelledby="faq-title">
            <div>
              <p className="eyebrow">A LITTLE CLARITY</p>
              <h2 className="display" id="faq-title">
                GOOD
                <br />
                <span>QUESTIONS.</span>
              </h2>
            </div>
            <div className="faq-list">
              <details>
                <summary>
                  Can you design and develop the whole product?
                  <svg>
                    <use href="#i-plus" />
                  </svg>
                </summary>
                <p>
                  Yes. We can work from structure and interface design through
                  development and launch, or focus on a specific part of an
                  existing product.
                </p>
              </details>
              <details>
                <summary>
                  Can you work with our existing systems?
                  <svg>
                    <use href="#i-plus" />
                  </svg>
                </summary>
                <p>
                  Yes. We start by understanding the current system, then agree
                  on the changes that will make a practical difference: an
                  interface update, a new feature or an integration.
                </p>
              </details>
              <details>
                <summary>
                  What kinds of AI projects can we explore?
                  <svg>
                    <use href="#i-plus" />
                  </svg>
                </summary>
                <p>
                  AI assistants, voice workflows, automated handoffs and tools
                  for your business information. The right scope depends on your
                  systems, data and review requirements.
                </p>
              </details>
              <details>
                <summary>
                  How do pricing and timelines work?
                  <svg>
                    <use href="#i-plus" />
                  </svg>
                </summary>
                <p>
                  Share what you want to build, your current systems and your
                  target launch date. We can then discuss scope, milestones and
                  a project estimate.
                </p>
              </details>
            </div>
          </section>
          <section className="editorial-content">
            <p className="eyebrow">WORKING TOGETHER</p>
            <div className="editorial-heading">
              <h2>
                LESS GUESSWORK.
                <br />
                MORE SHARED CONTEXT.
              </h2>
              <p>Start with the context. Shape the right next step.</p>
            </div>
            <div className="editorial-grid">
              <article>
                <span className="editorial-number">01</span>
                <h3>Bring the business context</h3>
                <p>
                  Tell us what your team does, who the product serves and where
                  the current experience creates friction. Existing screens,
                  examples and real workflows are useful starting points.
                </p>
              </article>
              <article>
                <span className="editorial-number">02</span>
                <h3>Make decisions visible</h3>
                <p>
                  A clear brief and an agreed design direction make feedback
                  more useful. We aim to connect design choices to the people,
                  tasks and constraints they need to support.
                </p>
              </article>
              <article>
                <span className="editorial-number">03</span>
                <h3>Keep the whole journey in view</h3>
                <p>
                  A polished homepage is one part of the experience. Navigation,
                  forms, internal screens and handoffs deserve the same
                  attention because they determine how the product works day to
                  day.
                </p>
              </article>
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
