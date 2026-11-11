import { useEffect, useRef } from "react";
export default function PricingSection() {
 const videoRef = useRef<HTMLVideoElement>(null);
 useEffect(() => {
  const video=videoRef.current;
  if(!video)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  const sync=()=>{
    if(visible&&!reduced.matches&&!document.hidden){
      if(!video.getAttribute('src')){video.src='/assets/pricing-background.mp4';video.load();}
      video.play().catch(()=>{});
    }else video.pause();
  };
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'250px'});
  observer.observe(video);reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{observer.disconnect();reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);video.pause();};
 },[]);
 return (
          <section
            className="pricing-section"
            id="pricing"
            aria-labelledby="pricing-title"
          >
            <div className="pricing-skyline-bg" aria-hidden="true">
              <video ref={videoRef} data-src="/assets/pricing-background.mp4" poster="/assets/pricing-skyline.jpg" muted loop playsInline preload="none" tabIndex={-1} />
            </div>
            <div className="pricing-inner">
              <div className="pricing-header">
                <div className="pricing-kicker-row">
                  <span>06 / INVESTMENT &amp; PLANS</span>
                  <div className="pricing-mode-switch" role="group" aria-label="Billing mode">
                    <button type="button" className="is-active" data-pricing-mode="monthly" aria-pressed="true">
                      Monthly Care
                    </button>
                    <button type="button" data-pricing-mode="sprint" aria-pressed="false">
                      Project Sprint <em>SAVE 20%</em>
                    </button>
                  </div>
                </div>
                <h2 id="pricing-title">
                  Pricing <strong>Table</strong>
                </h2>
                <span className="pricing-title-bar" aria-hidden="true" />
              </div>
              <div className="pricing-cards-grid">
                {[
                  {
                    id: "basic",
                    ribbon: "BASIC",
                    subtitle: "Economic",
                    monthlyWhole: "9",
                    monthlyDec: ".99",
                    monthlyUnit: "/month",
                    sprintWhole: "990",
                    sprintDec: ".00",
                    sprintUnit: "/sprint",
                    desc: "High-converting responsive website, clean UI/UX journeys, CMS setup and technical SEO foundation.",
                    featured: false,
                  },
                  {
                    id: "premium",
                    ribbon: "PREMIUM",
                    subtitle: "The Best",
                    monthlyWhole: "19",
                    monthlyDec: ".99",
                    monthlyUnit: "/month",
                    sprintWhole: "1,990",
                    sprintDec: ".00",
                    sprintUnit: "/sprint",
                    desc: "Custom Next.js web experience, interactive motion, client dashboard and connected API workflows.",
                    featured: true,
                  },
                  {
                    id: "pro",
                    ribbon: "PRO",
                    subtitle: "Business",
                    monthlyWhole: "29",
                    monthlyDec: ".99",
                    monthlyUnit: "/month",
                    sprintWhole: "2,990",
                    sprintDec: ".00",
                    sprintUnit: "/sprint",
                    desc: "Full-stack SaaS or iOS & Android mobile product, custom CRM/ERP portals and real-time analytics.",
                    featured: false,
                  },
                  {
                    id: "ultra",
                    ribbon: "ULTRA",
                    subtitle: "The Big",
                    monthlyWhole: "39",
                    monthlyDec: ".99",
                    monthlyUnit: "/month",
                    sprintWhole: "3,990",
                    sprintDec: ".00",
                    sprintUnit: "/sprint",
                    desc: "Autonomous AI agents, voice AI pipelines, n8n/LangGraph automation and dedicated engineering squad.",
                    featured: false,
                  },
                ].map((plan) => (
                  <article
                    key={plan.id}
                    className={
                      "pricing-card3d" +
                      (plan.featured ? " is-featured is-selected" : "")
                    }
                    data-plan-id={plan.id}
                    data-plan-name={`${plan.ribbon} (${plan.subtitle})`}
                    data-whole-monthly={plan.monthlyWhole}
                    data-dec-monthly={plan.monthlyDec}
                    data-unit-monthly={plan.monthlyUnit}
                    data-whole-sprint={plan.sprintWhole}
                    data-dec-sprint={plan.sprintDec}
                    data-unit-sprint={plan.sprintUnit}
                  >
                    <div className="pricing-ribbon">
                      <span>{plan.ribbon}</span>
                    </div>
                    <div className="pricing-card-body">
                      <h3>{plan.subtitle}</h3>
                      <div className="pricing-price">
                        <div className="pricing-amount">
                          <sup>$</sup>
                          <strong data-price-whole>{plan.monthlyWhole}</strong>
                          <small data-price-dec>{plan.monthlyDec}</small>
                        </div>
                        <span className="pricing-unit" data-price-unit>
                          {plan.monthlyUnit}
                        </span>
                      </div>
                      <p>{plan.desc}</p>
                      <button
                        type="button"
                        className="pricing-select-btn"
                        data-select-plan={plan.id}
                        aria-pressed={plan.featured}
                        aria-label={`Select ${plan.ribbon} plan`}
                      >
                        Select
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
);}
