import SectionProjectButton from "@/components/SectionProjectButton";
export default function ServicesAccordion() {return (
          <section
            className="services-section"
            id="services"
            aria-labelledby="services-title"
          >
            <div className="section-label">
              <span>04 / OUR EXPERTISE</span>
              <SectionProjectButton />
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
);}
