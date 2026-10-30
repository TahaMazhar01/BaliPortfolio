import { useState } from 'react';

const projects = [
 { title: 'Schedio', category: 'Productivity / Web + Mobile', href: '/project-schedio', image: 'https://cdn.21st.dev/assets/mirror/13/136a9ebd61301d447caa0b36be502f9ee34efbf02d3fc5b486d4e1b58665e325.jpg' },
 { title: 'BaliTech HRMS', category: 'People operations / Software', href: '/project-hrms', image: 'https://cdn.21st.dev/assets/mirror/29/2960d6713f067e764e9d6dc6efda70bf3bd5f4565622a172b66e322db6dd2e92.jpg' },
 { title: 'Frontier Bot', category: 'Conversations / Voice AI', href: '/project-frontier', image: 'https://cdn.21st.dev/assets/mirror/49/49bbd3006839a54893ff0c73dfe07e05210806d2805413d9440b3d8cc9bcfd95.jpg' },
 { title: 'The Safe Quote', category: 'Insurance / Digital experience', href: '/project-safequote', image: 'https://cdn.21st.dev/assets/mirror/3e/3ec3530692fd0fdaf48ea23992a81be8e1a179245feb0f34962e69967765f861.jpg' },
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


