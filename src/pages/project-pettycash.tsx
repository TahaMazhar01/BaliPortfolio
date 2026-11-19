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
        <title>{data["project-pettycash"].title}</title>
        <meta
          name="description"
          content={data["project-pettycash"].description}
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
            <p className="eyebrow">WORK / 01 / LIVE APPLICATION — GO CONNECTIVO</p>
            <h1>PETTY CASH</h1>
            <p className="intro-copy">
              Petty Cash is a centralized expense management solution that gives
              businesses greater control over daily spending, staff advances,
              and reimbursements across multiple offices.
            </p>
          </section>
          <section className="case-body">
            <div className="case-meta">
              <span>WEB + MOBILE + DESKTOP PLATFORM</span>
              <span>
                Expense Management / Role-Based Access / Multi-Office Control
              </span>
            </div>
            <div className="case-art">
              <div className="showcase" data-showcase="pettycash" />
            </div>
            <p className="case-disclosure">
              Previews shown above and below are captures from the live Petty
              Cash application across dark financial overview and light team
              management modes.
            </p>

            <div className="petty-case-screens">
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap">
                  <img
                    src="/assets/petty-cash-overview.jpg"
                    alt="Petty Cash Dark Mode Overview screen showing Total Given Out PKR 120,000, Available, On Hold, Spent metrics, weekly spending chart, and recent activity"
                    width={500}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">OVERVIEW DASHBOARD · DARK MODE</span>
                  <h3>Allocated Funds &amp; Real-Time Balances</h3>
                  <p>
                    Dedicated Super Admin &amp; Finance dashboards automatically
                    track total allocated funds, available balances, on-hold
                    approvals, expenditure charts, and recent activity across
                    offices.
                  </p>
                </figcaption>
              </figure>
              <figure className="petty-case-screen">
                <div className="petty-case-img-wrap">
                  <img
                    src="/assets/petty-cash-users.jpg"
                    alt="Petty Cash Light Mode Users screen showing 24 total users, 22 active across 5 offices, Super Admin, Finance Manager, Manager, Staff, and Administrator roles"
                    width={450}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="petty-cap-tag">TEAM &amp; ACCESS · LIGHT MODE</span>
                  <h3>Role-Based Multi-Office Oversight</h3>
                  <p>
                    Manage team members across offices with granular role-based
                    permissions—Super Admin, Finance Manager, Manager, Staff,
                    and Administrator—with instant office filtering and status
                    controls.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="case-story">
              <div>
                <p className="eyebrow">01 / PLATFORM CAPABILITIES</p>
                <h2>
                  WHAT IT
                  <br />
                  STREAMLINES.
                </h2>
                <ul>
                  <li>
                    Centralized control over daily spending, staff advances, and
                    reimbursements across multiple offices
                  </li>
                  <li>
                    Digital receipt uploads paired with cash and card payment
                    records and fast submission approvals
                  </li>
                  <li>
                    Automatic tracking of allocated funds, total expenditure,
                    on-hold requests, and remaining balances
                  </li>
                  <li>
                    Role-based access, dedicated dashboards, full transaction
                    histories, notifications, and detailed reporting
                  </li>
                  <li>
                    Cross-platform accessibility across web, mobile, and desktop
                    environments
                  </li>
                </ul>
              </div>
              <div>
                <p className="eyebrow">02 / FINANCIAL OVERSIGHT</p>
                <h2>
                  BUILT FOR
                  <br />
                  ACCOUNTABILITY.
                </h2>
                <p>
                  The platform streamlines expense submissions and approvals
                  through digital receipt uploads, cash and card payment
                  records, and automatic tracking of allocated funds,
                  expenditure, and remaining balances.
                </p>
                <p>
                  Role-based access, dedicated dashboards, transaction
                  histories, notifications, and detailed reporting provide
                  finance teams with clear oversight and strengthen financial
                  accountability.
                </p>
                <p>
                  Accessible across web, mobile, and desktop, Petty Cash helps
                  organizations reduce administrative effort, improve expense
                  visibility, and maintain consistent control over operational
                  spending.
                </p>
                <button
                  type="button"
                  className="cut-button"
                  data-contact
                  data-service="Custom software"
                >
                  Build a system like Petty Cash ↗
                </button>
              </div>
            </div>
            <a className="next-project" href="/project-schedio">
              <small>NEXT PROJECT</small>
              <span>Schedio ↗</span>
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

