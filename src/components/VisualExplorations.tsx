import SectionProjectButton from './SectionProjectButton';
import styles from './VisualExplorations.module.css';
const previews=[
 {name:'The Safe Quote',type:'WEBSITE / BRAND EXPERIENCE',image:'/assets/web-gallery/user-safequote-hero.jpg',href:'/project-safequote'},
 {name:'Schedio',type:'WEB APP / CLIENT WORKSPACE',image:'/assets/web-gallery/user-schedio-pipeline.jpg',href:'/project-schedio'},
 {name:'People Operations',type:'SOFTWARE / HR DASHBOARD',image:'/assets/hrms-command.jpg',href:'/project-hrms'},
];
export default function VisualExplorations(){return <section id="web-designs" className={`visual-explorations ${styles.section}`} aria-labelledby="explorations-title">
 <div className={styles.top}><p>WEB DESIGN / VISUAL EXPLORATIONS</p><SectionProjectButton/></div>
 <div className={styles.intro}><h1 id="explorations-title">EVERY FRAME.<br/><em>A NEW PERSPECTIVE.</em></h1><p>Websites with personality. Workspaces with purpose.<br/>A closer look at the digital experiences we design and build.</p></div>
 <div className={styles.gallery} aria-label="Website and software previews">{previews.map((item,i)=><a className={styles.card} key={item.name} href={item.href} style={{'--turn':`${[-4,1,4][i]}deg`} as React.CSSProperties}><div className={styles.chrome}><span aria-hidden="true">● ● ●</span><span>{item.name}</span><span aria-hidden="true">↗</span></div><div className={styles.screen}><img src={item.image} alt={`${item.name} — actual project interface`} width={1024} height={571} loading="eager" decoding="async"/></div><div className={styles.caption}><div><small>{item.type}</small><strong>{item.name}</strong></div><span aria-hidden="true">↗</span></div></a>)}</div>
 <div className={styles.bottom}><span>REAL PROJECTS. THOUGHTFUL INTERFACES.</span><span className={styles.mobileHint}>SWIPE TO EXPLORE →</span><a href="#work-pettycash">Explore the case studies ↓</a></div>
 </section>}
