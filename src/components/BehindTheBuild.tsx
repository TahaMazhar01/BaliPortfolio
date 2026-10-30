import { useState } from 'react';
const projects = [
 {id:'schedio',name:'Schedio',kind:'PRODUCTIVITY / WEB + MOBILE',headline:'One working day. One connected workspace.',problem:'Meetings, tasks and notes belong to the same working day. The product needs to keep those journeys connected.',decision:'Bring scheduling and availability into a shared workspace, with consistent journeys across web and mobile.',scope:['Booking & availability','Tasks & notes','Flutter mobile app'],image:'/assets/intro-schedio.jpg',href:'/project-schedio',note:'Interface study · sample content'},
 {id:'hrms',name:'BaliTech HRMS',kind:'OPERATIONS / CUSTOM SOFTWARE',headline:'People operations, with a place for every role.',problem:'Employees and managers need different views of attendance, leave, recruitment and payroll.',decision:'Organise the platform around those roles and connect everyday HR workflows in one system.',scope:['Employee & manager portals','Attendance & leave','Payroll workflows'],image:'/assets/intro-hrms.jpg',href:'/project-hrms',note:'Interface study · sample content'},
 {id:'frontier',name:'Frontier Bot',kind:'CONVERSATIONS / VOICE AI',headline:'Automation that knows when to hand over.',problem:'A qualification call needs a clear next step when the conversation is ready for a human team.',decision:'Connect conversational call handling, qualification and transfer within the wider dialer workflow.',scope:['Conversational call handling','Qualification flow','Human handoff'],image:'/assets/intro-frontier.jpg',href:'/project-frontier',note:'Visual simulation · no live calls'}
];
export default function BehindTheBuild(){
 const [active,setActive]=useState(0);const project=projects[active];
 return <section id="home-expertise" className="build-stories" aria-labelledby="build-stories-title">
  <div className="build-stories-kicker"><span>02 / BEHIND THE BUILD</span><span>THE THINKING BEHIND THE SCREENS</span></div>
  <div className="build-stories-layout">
   <div className="build-stories-intro"><h2 id="build-stories-title">GOOD DESIGN.<br/><em>A CLEAR <br/>REASON.</em></h2><p>Look beyond the interface. Explore the product need, the decisions behind it and what each build connects.</p>
    <div className="build-story-selector" role="group" aria-label="Choose a project breakdown">{projects.map((p,i)=><button key={p.id} type="button" aria-pressed={active===i} aria-controls="build-story-detail" onClick={()=>setActive(i)}><span>0{i+1}</span><strong>{p.name}</strong><span aria-hidden="true">↗</span></button>)}</div>
    <a className="build-all-work" href="/work">EXPLORE ALL PROJECTS <span>↗</span></a>
   </div>
   <div className="build-story-detail" id="build-story-detail" aria-live="polite" aria-atomic="true">
    <div className="build-story-visual" key={project.id}><img src={project.image} alt={project.name+' — '+project.note} loading="lazy"/><span className="build-story-counter">0{active+1} / 03</span></div>
    <div className="build-story-caption"><span>{project.kind}</span><span>{project.note}</span></div>
    <h3>{project.headline}</h3>
    <div className="build-story-reason"><div><span>01 / THE PRODUCT NEED</span><p>{project.problem}</p></div><div><span>02 / THE DESIGN DECISION</span><p>{project.decision}</p></div></div>
    <div className="build-story-delivery"><div><span>CONNECTED IN THIS BUILD</span><ul>{project.scope.map(item=><li key={item}>{item}</li>)}</ul></div><a href={project.href}>View project <span aria-hidden="true">↗</span></a></div>
   </div>
  </div>
 </section>;
}

