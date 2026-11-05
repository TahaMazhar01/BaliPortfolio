import Head from 'next/head';
import { SqueezeCarousel, type SqueezeSlide } from './ui/carousel-squeeze';
import styles from './ProcessShowcase.module.css';

const slides: SqueezeSlide[] = [
  {
    "id": "brief",
    "title": "A shared brief.",
    "description": "A written starting point that captures your audience, the problem to solve and the priorities we agree together.",
    "image": "/assets/deliverables/brief-campaign.webp",
    "imageFit": "contain",
    "imageAlt": "Bali and a client agree a shared brief across a meeting table.",
    "action": "Discuss your project",
    "href": "/contact"
  },
  {
    "id": "scope",
    "title": "An agreed scope.",
    "description": "A clear view of what belongs in the first release, what depends on other work and what can follow later.",
    "image": "/assets/deliverables/scope-campaign.webp",
    "imageFit": "contain",
    "imageAlt": "A robotic hand selects an orange chess king to illustrate agreed priorities.",
    "action": "Discuss your project",
    "href": "/contact"
  },
  {
    "id": "feedback",
    "title": "A decision trail.",
    "description": "Review notes and agreed changes keep feedback useful, so everyone knows what changed and why.",
    "image": "/assets/deliverables/feedback-campaign.webp",
    "imageFit": "contain",
    "imageAlt": "Bali reviews a laptop with shared feedback and clear decisions.",
    "action": "Discuss your project",
    "href": "/contact"
  },
  {
    "id": "quality",
    "title": "A launch checklist.",
    "description": "We review key journeys and screen sizes, track issues and agree what needs to be ready before launch.",
    "image": "/assets/deliverables/quality-campaign.webp",
    "imageFit": "contain",
    "imageAlt": "Bali and a client review a launch checklist together.",
    "action": "Discuss your project",
    "href": "/contact"
  },
  {
    "id": "handover",
    "title": "A proper handover.",
    "description": "Project access, practical guidance and a walkthrough help your team take ownership of the finished work.",
    "image": "/assets/deliverables/handover-campaign.webp",
    "imageFit": "contain",
    "imageAlt": "Four handover tags: access, guide, ownership and support.",
    "action": "Discuss your project",
    "href": "/contact"
  },
  {
    "id": "next",
    "title": "A next-step plan.",
    "description": "We discuss ongoing responsibilities, support needs and future priorities so the next stage has a clear direction.",
    "image": "/assets/deliverables/next-steps-themed.webp",
    "imageFit": "contain",
    "imageAlt": "A hand draws orange steps labelled Review, Prioritise and Move forward.",
    "action": "Discuss your project",
    "href": "/contact"
  }
];
export default function ProcessShowcase(){
 return <section id="services" className={`squeeze-showcase ${styles.section}`} aria-labelledby="process-showcase-title">
 <Head><link rel="stylesheet" href="/assets/carousel-squeeze.css" /></Head>
 <div className={styles.label}><span>04 / WHAT YOU TAKE AWAY</span><span>CLARITY AT EVERY HANDOVER</span></div>
 <header className={styles.header}><h2 id="process-showcase-title">MORE THAN A BUILD.<br/><span>CLARITY YOU KEEP.</span></h2><p>Clear decisions, useful documentation and a confident handover. Here’s what supports the work.</p></header>
 <SqueezeCarousel autoplay interval={2800} duration={850} slides={slides} accent="#ff7900" accentForeground="#111315" radius={12} gap={24} slatGap={10} label="Project deliverables and handover" />
 </section>;
}


