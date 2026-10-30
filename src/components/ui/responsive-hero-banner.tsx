import React from 'react';

/** Adapted from the supplied 21st ResponsiveHeroBanner: cosmic background,
 * glass badge, centered serif title, pill actions and technology signature. */
export default function ResponsiveHeroBanner() {
  return <section className="expertise-cosmic-hero" aria-labelledby="expertise-hero-title">
    <img className="cosmic-background" src="/assets/expertise-cosmos.webp" alt="" fetchPriority="high" />
    <div className="cosmic-content">
      <div className="cosmic-badge"><span>02</span> GO CONNECTIVO / EXPERTISE</div>
      <h1 id="expertise-hero-title">Every part.<br /><em>Connected.</em></h1>
      <p>From websites and mobile apps to AI and automation.<br className="cosmic-desktop-break" /> One team to design, build and connect your next idea.</p>
      <div className="cosmic-actions"><a href="/studio#services">Explore our expertise <span aria-hidden="true">↗</span></a><button type="button" data-contact>Start a project <span aria-hidden="true">→</span></button></div>
      <nav className="cosmic-links" aria-label="Explore expertise"><a href="#ai-solutions">AI & automation</a><a href="#ui-styles">Apps & software</a><a href="#website-themes">Web experiences</a><a href="#toolkit">Our toolkit</a></nav>
    </div>
  </section>;
}
