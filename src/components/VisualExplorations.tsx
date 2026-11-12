import SectionProjectButton from './SectionProjectButton';
import styles from './VisualExplorations.module.css';

export default function VisualExplorations() {
  return <section id="web-designs" className={`tilted-work visual-explorations ${styles.section}`} aria-labelledby="explorations-title">
    <div className={styles.top}><p>WEB DESIGN / VISUAL EXPLORATIONS</p><SectionProjectButton /></div>
    <div className={`tilted-copy ${styles.copy}`}>
      <h1 id="explorations-title">EVERY FRAME.<br /><em>A NEW PERSPECTIVE.</em></h1>
    </div>
    <div className="tilted-band" aria-hidden="true" />
    <div className={`tilted-bottom ${styles.bottom}`}>
      <p>Websites with personality. Workspaces with purpose.<br />Real projects. Thoughtful interfaces.</p>
      <div className={styles.actions}><button type="button" data-tilt-pause>Pause motion Ⅱ</button><a href="#work-pettycash">Explore the case studies ↓</a></div>
    </div>
  </section>;
}
