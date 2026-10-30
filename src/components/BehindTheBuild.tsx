import { useState } from 'react';

const projects = [
 { title: 'Schedio', category: 'Productivity / Web + Mobile', href: '/project-schedio', image: '/assets/reference-previews/cinematic-1.webp' },
 { title: 'BaliTech HRMS', category: 'People operations / Software', href: '/project-hrms', image: '/assets/reference-previews/cinematic-2.webp' },
 { title: 'Frontier Bot', category: 'Conversations / Voice AI', href: '/project-frontier', image: '/assets/reference-previews/cinematic-3.webp' },
 { title: 'The Safe Quote', category: 'Insurance / Digital experience', href: '/project-safequote', image: '/assets/reference-previews/cinematic-4.webp' },
];

export default function BehindTheBuild() {
 const [active, setActive] = useState<number | null>(null);
 return <section id="home-expertise" className="cinematic-projects" aria-labelledby="cinematic-title">
  <div className="cinematic-inner">
   <header className="cinematic-header"><div><span>02 / SELECTED PROJECTS</span><h2 id="cinematic-title">Behind the build.</h2></div><a href="/work">Explore the collection <span aria-hidden="true">↗</span></a></header>
   <div className="cinematic-list" onMouseLeave={() => setActive(null)}>
    {projects.map((project, index) => <article key={project.title} className={`cinematic-row${active === index ? ' is-active' : ''}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>
     <div className="cinematic-photo" aria-hidden="true"><img src={project.image} alt="" loading="lazy"/><div/></div>
     <button className="cinematic-trigger" type="button" aria-expanded={active === index} aria-controls={`cinematic-detail-${index}`} onClick={() => setActive(index)}>
      <span className="cinematic-index">0{index + 1}</span><h3>{project.title}</h3>
     </button>
     <div className="cinematic-meta" id={`cinematic-detail-${index}`}><span>{project.category}</span></div>
     <a className="cinematic-link" href={project.href} aria-label={`View ${project.title} project`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>
    </article>)}
   </div>
  </div>
 </section>;
}


