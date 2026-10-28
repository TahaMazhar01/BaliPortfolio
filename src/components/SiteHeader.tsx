export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Go Connectivo home">
        <img
          src="/assets/logo.webp"
          alt="Go Connectivo"
          width={470}
          height={194}
        />
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/work">
          Work <sup>05</sup>
        </a>
        <a href="/expertise">Expertise</a>
        <a href="/studio">Studio</a>
        <a href="/studio#process">Process</a>
      </nav>
      <div className="header-actions">
        <button className="bracket-link header-contact" data-contact>
          <span aria-hidden="true">[</span> Start a project{" "}
          <span aria-hidden="true">↗ ]</span>
        </button>
        <button
          className="menu-toggle"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls="menu-dialog"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
