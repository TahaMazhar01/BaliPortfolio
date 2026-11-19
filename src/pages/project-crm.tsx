import Head from "next/head";
import NavigationDialog from "@/components/NavigationDialog";
import ProjectBriefDialog from "@/components/ProjectBriefDialog";
import ProjectDialog from "@/components/ProjectDialog";
import SiteFooter from "@/components/SiteFooter";
import StudioContactCTA from "@/components/StudioContactCTA";
import SiteHeader from "@/components/SiteHeader";
import WorkflowDialog from "@/components/WorkflowDialog";
import data from "@/data/pages.json";

const screens = [
  {
    file: "dashboard",
    height: 674,
    title: "CRM command center",
    alt: "CRM dashboard with lead totals, campaign activity, and data refinement metrics",
  },
  {
    file: "export-workflow",
    height: 682,
    title: "Export workflow",
    alt: "CRM export screen with campaign, vendor, and state filters next to data availability",
  },
];

export default function CRMProject() {
  const page = data["project-crm"];
  return (
    <>
      <Head>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="page-intro crm-project-intro">
          <p className="eyebrow">WORK / GO CONNECTIVO</p>
          <h1>BUSINESS CRM</h1>
          <p className="intro-copy">{page.description}</p>
        </section>
        <section className="case-body">
          <div className="case-meta">
            <span>CUSTOM BUSINESS SOFTWARE</span>
            <span>Lead operations / Campaign reporting / Data exports</span>
          </div>
          <div className="crm-screens">
            {screens.map(screen => (
              <figure className="crm-screen" key={screen.file}>
                <figcaption>
                  <span>{screen.title}</span>
                  <a href={`/assets/crm/${screen.file}.webp`} target="_blank" rel="noreferrer">View full size ↗</a>
                </figcaption>
                <img
                  src={`/assets/crm/${screen.file}.webp`}
                  alt={screen.alt}
                  width={1294}
                  height={screen.height}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
          <a className="next-project" href="/work">
            <small>GO CONNECTIVO</small>
            <span>Explore all work ↗</span>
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
    </>
  );
}
