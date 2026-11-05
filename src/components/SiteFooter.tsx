export default function SiteFooter() {
  return (
    <footer
      className="site-footer"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="footer-panel">
        <canvas
          className="contour-canvas"
          data-contour="dark"
          aria-hidden="true"
        />
        <div className="footer-top">
          <a className="footer-brand" href="/" aria-label="Go Connectivo home">
            <img
              src="/assets/logo.webp"
              alt="Go Connectivo"
              width={470}
              height={194}
            />
          </a>
          <p>
            YOUR NEXT CHAPTER
            <br /> STARTS WITH A CONVERSATION.
          </p>
        </div>
        <div className="footer-main">
          <nav aria-label="Footer navigation">
            <a href="/work">
              WORK <span>01 ↗</span>
            </a>
            <a href="/expertise">
              EXPERTISE <span>02 ↗</span>
            </a>
            <a href="/studio">
              STUDIO <span>03 ↗</span>
            </a>
            <a href="/process#process">
              PROCESS <span>04 ↗</span>
            </a>
          </nav>
          <div className="footer-callout">
            <h2 className="display" id="contact-title">
              LET’S BUILD
              <br />
              WHAT’S <span>NEXT.</span>
            </h2>
            <button className="cut-button cut-button-orange" data-contact>
              Start a project{" "}
              <svg>
                <use href="#i-arrow" />
              </svg>
            </button>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          CONNECTIVO<span>↗</span>
        </div>
        <div className="footer-bottom">
          <span>© 2026 GO CONNECTIVO</span>
          <a href="mailto:support@goconnectivo.com">
            SUPPORT@GOCONNECTIVO.COM ↗
          </a>
          <a href="/">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
