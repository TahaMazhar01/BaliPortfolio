export default function NavigationDialog() {
  return (
    <dialog
      className="menu-dialog"
      id="menu-dialog"
      aria-label="Navigation menu"
    >
      <div className="menu-top">
        <a className="brand" href="/">
          <img
            src="/assets/logo.webp"
            alt="Go Connectivo"
            width={470}
            height={194}
          />
        </a>
        <button
          className="dialog-close"
          data-close-dialog
          aria-label="Close menu"
        >
          <svg>
            <use href="#i-close" />
          </svg>
        </button>
      </div>
      <nav>
        <a href="/work">
          <span>01</span> Work ↗
        </a>
        <a href="/expertise">
          <span>02</span> Expertise ↗
        </a>
        <a href="/studio">
          <span>03</span> Studio ↗
        </a>
        <a href="/process#process">
          <span>04</span> Process ↗
        </a>
        <button data-contact>
          <span>05</span> Start a project ↗
        </button>
      </nav>
      <a className="menu-email" href="mailto:support@goconnectivo.com">
        support@goconnectivo.com
      </a>
    </dialog>
  );
}
