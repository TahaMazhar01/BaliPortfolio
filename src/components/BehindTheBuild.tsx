import { useState } from 'react';

const projects = [
 { title: 'Sales Arena', category: 'Sales performance / Gamification platform', href: '/project-sales-arena', image: '/assets/sales-arena/championship.jpg' },
 { title: 'Business CRM', category: 'Lead operations / Web software', href: '/project-crm', image: '/assets/crm/dashboard.webp' },
 { title: 'Schedio', category: 'Productivity / Web + Mobile', href: '/project-schedio', image: '/assets/schedio-pipeline.jpg' },
 { title: 'The Safe Quote', category: 'Insurance / Digital experience', href: '/project-safequote', image: '/assets/safequote-site.jpg' },
 { title: 'People Operations HRMS', category: 'People operations / Software', href: '/project-hrms', image: '/assets/hrms-command.jpg' },
];

export default function BehindTheBuild() {
 const [active, setActive] = useState<number | null>(null);
 return <section id="home-expertise" className="cinematic-projects" aria-labelledby="cinematic-title">
  <div className="cinematic-inner">
   <header className="cinematic-header"><div><span>02 / SELECTED PROJECTS</span><h2 id="cinematic-title">Behind the build.</h2></div><a href="/work">Explore the collection <span aria-hidden="true">↗</span></a></header>
   <div className="cinematic-list" onPointerLeave={event => { if (event.pointerType === 'mouse') setActive(null); }}>
    {projects.map((project, index) => <article key={project.title} className={`cinematic-row${active === index ? ' is-active' : ''}`} onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(index); }}>
     <div className="cinematic-row-heading">
      <h3>
       <button className="cinematic-trigger" type="button" aria-expanded={active === index} aria-controls={`cinematic-detail-${index}`} onClick={() => setActive(current => current === index ? null : index)}>
        <span className="cinematic-index" aria-hidden="true">0{index + 1}</span>{project.title}
       </button>
      </h3>
      <a className="cinematic-link" href={project.href} aria-label={`View ${project.title} project`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>
     </div>
     <div className="cinematic-detail" id={`cinematic-detail-${index}`} inert={active !== index} aria-hidden={active !== index}>
      <div className="cinematic-detail-inner">
       <div className="cinematic-photo"><img src={project.image} alt={`${project.title} interface preview`} loading="lazy" decoding="async"/></div>
       <p className="cinematic-meta">{project.category}</p>
      </div>
     </div>
    </article>)}
   </div>
  </div>
 </section>;
}


