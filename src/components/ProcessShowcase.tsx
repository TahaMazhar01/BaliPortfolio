import Head from 'next/head';
import { SqueezeCarousel, type SqueezeSlide } from './ui/carousel-squeeze';
import styles from './ProcessShowcase.module.css';

const slides: SqueezeSlide[] = [
 { id:'web', title:'Websites with a clear next step.', description:'From the first impression to the final interaction, we shape a website around your audience and your goals.', image:'/assets/web-gallery/user-haven.jpg', imageAlt:'Landscape-led website interface', action:'Explore our work', href:'/work' },
 { id:'software', title:'Software built around your workflow.', description:'Bring tasks, people and reporting into a focused workspace that makes everyday operations easier.', image:'/assets/intro-hrms.jpg', imageAlt:'BaliTech HRMS software preview', action:'View the project', href:'/project-hrms' },
 { id:'mobile', title:'Your product, within reach.', description:'Thoughtful mobile journeys connect the screens, actions and information your users need on the move.', image:'/assets/app-finance.jpg', imageAlt:'Mobile finance app screens', action:'Explore mobile products', href:'/expertise' },
 { id:'commerce', title:'Shopping experiences that flow.', description:'Make products easy to discover, compare and choose with a clear path through the experience.', image:'/assets/app-fashion-reference.jpg', imageAlt:'Mobile fashion shopping interface', action:'Explore our expertise', href:'/expertise' },
 { id:'platform', title:'Connected tools. A simpler day.', description:'We bring useful features together in a product your team can understand and use.', image:'/assets/intro-schedio.jpg', imageAlt:'Schedio productivity product preview', action:'View the project', href:'/project-schedio' },
 { id:'brand', title:'A digital presence that feels like you.', description:'We combine your story, content and visual direction into a consistent experience across screens.', image:'/assets/web-gallery/user-brandlyft.jpg', imageAlt:'Brand and creator website preview', action:'Explore our work', href:'/work' },
];
export default function ProcessShowcase(){
 return <section id="services" className={`squeeze-showcase ${styles.section}`} aria-labelledby="process-showcase-title">
 <Head><link rel="stylesheet" href="/assets/carousel-squeeze.css" /></Head>
 <div className={styles.label}><span>04 / OUR EXPERTISE</span><span>FROM IDEA TO EXPERIENCE</span></div>
 <header className={styles.header}><h2 id="process-showcase-title">ONE TEAM.<br/><span>MANY POSSIBILITIES.</span></h2><p>Websites, software and mobile products.<br/>Explore what we can build together.</p></header>
 <SqueezeCarousel autoplay interval={2800} duration={850} slides={slides} accent="#ff7900" accentForeground="#111315" radius={12} gap={24} slatGap={10} label="Web, software and mobile experiences" />
 </section>;
}

