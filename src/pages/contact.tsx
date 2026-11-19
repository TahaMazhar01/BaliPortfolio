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
        <title>{data["contact"].title}</title>
        <meta name="description" content={data["contact"].description} />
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
            <p className="eyebrow">04 / GO CONNECTIVO</p>
            <h1>
              LET’S BUILD
              <br />
              <span>WHAT’S NEXT.</span>
            </h1>
            <p className="intro-copy">
              Tell us what you’re working on, what needs to change, and where
              you want to go.
            </p>
          </section>
          <section className="contact-page">
            <div>
              <p className="eyebrow">START A CONVERSATION</p>
              <h2>
                YOUR IDEA.
                <br />
                OUR NEXT CHAPTER.
              </h2>
              <p>
                Prepare a short project brief and send it through your email
                app.
              </p>
              <button className="cut-button" data-contact>
                Prepare your project brief ↗
              </button>
            </div>
            <a href="mailto:support@goconnectivo.com">
              support@goconnectivo.com ↗
            </a>
          </section>
          <section className="editorial-content">
            <p className="eyebrow">BEFORE WE TALK</p>
            <div className="editorial-heading">
              <h2>
                A LITTLE CONTEXT
                <br />
                GOES A LONG WAY.
              </h2>
              <p>Start with the context. Shape the right next step.</p>
            </div>
            <div className="editorial-grid">
              <article>
                <span className="editorial-number">01</span>
                <h3>What do you want to change?</h3>
                <p>
                  Describe the idea or the problem in your own words. Share who
                  will use the product and what a useful first version should
                  help them do.
                </p>
              </article>
              <article>
                <span className="editorial-number">02</span>
                <h3>What already exists?</h3>
                <p>
                  Mention your current website, software, content and
                  integrations. Links or a short description help us understand
                  the starting point. Please leave passwords and private records
                  out of your brief.
                </p>
              </article>
              <article>
                <span className="editorial-number">03</span>
                <h3>What are the constraints?</h3>
                <p>
                  If you have a target date, budget range or important
                  dependency, include it. These details help frame a realistic
                  discussion about scope and next steps.
                </p>
              </article>
            </div>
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
