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
  { file: "championship", height: 450, title: "Monthly championship", alt: "Sales Arena monthly championship with podium rankings, validated sales, bonuses and live leaderboard" },
  { file: "team-arena", height: 450, title: "Team Arena — head-to-head competition", alt: "Sales Arena Team Sigma versus Team Panthers competition with team totals, close rates and individual rankings" },
];

export default function SalesArenaProject() {
  const page = data["project-sales-arena"];
  return (
    <>
      <Head>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <style jsx>{`
        .sales-arena-overview { max-width: 850px; margin: 32px 0 48px; }
        .sales-arena-overview h2 { font-size: clamp(30px, 4vw, 56px); line-height: 1.08; margin-bottom: 24px; }
        .sales-arena-overview p { font-size: clamp(16px, 1.4vw, 20px); line-height: 1.7; margin: 16px 0; }
      `}</style>
      <main id="main">
        <section className="page-intro crm-project-intro">
          <p className="eyebrow">WORK / GO CONNECTIVO</p>
          <h1>SALES ARENA</h1>
          <p className="intro-copy">{page.description}</p>
        </section>
        <section className="case-body">
          <div className="case-meta">
            <span>REAL-TIME SALES / GAMIFICATION</span>
            <span>Live broadcasts / Team competitions / Rewards</span>
          </div>
          <div className="sales-arena-overview">
            <h2>Turn every validated sale into a team moment.</h2>
            <p>Sales Arena transforms validated sales into interactive live broadcasts, bringing dynamic leaderboards, team competitions, milestone celebrations and performance recognition to the sales floor.</p>
            <p>Automated reward tracking, cash bonus celebrations and Spin &amp; Win experiences combine immersive animations and sound effects to keep teams engaged and motivated.</p>
            <p>Centralized administrative controls, seamless CRM integration and optimized multi-screen displays connect performance data with a shared, competitive workplace experience.</p>
          </div>
          <div className="crm-screens">
            {screens.map(screen => (
              <figure className="crm-screen" key={screen.file}>
                <figcaption>
                  <span>{screen.title}</span>
                  <a href={`/assets/sales-arena/${screen.file}.jpg`} target="_blank" rel="noreferrer">View full size ↗</a>
                </figcaption>
                <img
                  src={`/assets/sales-arena/${screen.file}.jpg`}
                  alt={screen.alt}
                  width={800}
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
