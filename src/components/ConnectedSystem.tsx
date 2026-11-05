export default function ConnectedSystem(){return (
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
);}
