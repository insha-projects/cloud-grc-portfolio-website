import { useState, useEffect } from 'react'

// ============================================================
// EDIT YOUR LINKS HERE — replace "#" with your real URLs later
// ============================================================
const LINKS = {
  github: 'https://github.com/insha-projects/cloud-grc-portfolio',
  linkedin: 'https://www.linkedin.com/in/insha-dosani/',
  email: 'mailto:inshadosani7@gmail.com',      // use "mailto:you@email.com" when ready
  resume: '/resume.pdf',     // link to Your PDF file (e.g. "/resume.pdf")
}

// Navigation menu items
const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

// Experience entries
const EXPERIENCE = [
  {
    title: 'IT Operations Analyst',
    company: 'SS International Inc. — Atlanta, GA',
    date: 'Feb 2025 – Present',
    description:
      'Supporting IT operations, endpoint troubleshooting, access-related workflows, POS systems, SOP documentation, and secure operational processes across business systems.',
    tags: ['IT Operations', 'Endpoint Support', 'Access Workflows', 'SOP Documentation', 'Security Controls'],
  },
  {
    title: 'IT Admin & System Support',
    company: 'Maxwell Energy Systems — Mumbai, India',
    date: 'May 2023 – Dec 2023',
    description:
      'Supported ISO 27001 readiness, access review documentation, ITGC evidence, SAP Access Control activities, SOP creation, and internal compliance tracking.',
    tags: ['ISO 27001', 'SAP Access Control', 'ITGC', 'Audit Evidence', 'Access Reviews'],
  },
]

// Project entries
const PROJECTS = [
  {
    title: 'AWS Security Risk Assessment',
    description:
      'Performed a security and compliance assessment of a basic AWS lab environment covering IAM, MFA, S3 bucket security, CloudTrail Event History, AWS Budgets, risks, controls, and recommendations.',
    tools: ['AWS IAM', 'S3', 'CloudTrail', 'AWS Budgets', 'Risk Register'],
    skills: ['Cloud risk assessment', 'Security control review', 'Audit evidence collection'],
    link: 'https://github.com/insha-projects/cloud-grc-portfolio/tree/main/01-aws-security-risk-assessment',
  },
  {
    title: 'IAM Least Privilege & Access Review',
    description:
      'Reviewed IAM users, groups, permissions, and MFA status to identify access risks and document least-privilege recommendations in a cloud security review format.',
    tools: ['AWS IAM', 'MFA', 'Access Review', 'Least Privilege', 'Documentation'],
    skills: ['IAM governance', 'Access control review', 'Risk-based recommendations'],
    link: 'https://github.com/insha-projects/cloud-grc-portfolio/tree/main/02-iam-governance-review',
  },
  {
    title: 'Federated Identity & SSO Implementation', 
    description:
      'Built an enterprise-style identity federation workflow using Okta and AWS IAM Identity Center to demonstrate centralized authentication, role-based access, and temporary cloud access.',
    tools: ['Okta', 'AWS IAM Identity Center', 'SAML', 'RBAC', 'SSO'],
    skills: ['Identity federation', 'Role-based access control', 'Cloud access governance'],
    link: 'https://github.com/insha-projects/cloud-grc-portfolio/tree/main/03-federated-identity-sso',
  },
  {
    title: 'Portfolio Website Deployment on AWS',
    description:
      'Built and deployed a personal professional portfolio website using React, Tailwind CSS, GitHub, and AWS Amplify to demonstrate cloud-based hosting, continuous deployment, and professional branding.',
    tools: ['React', 'Tailwind CSS', 'GitHub', 'AWS Amplify', 'Custom Domain'],
    skills: ['Cloud hosting', 'CI/CD deployment', 'Frontend development', 'AWS deployment'],
    link: 'https://github.com/insha-projects/cloud-grc-portfolio-website',
  },
]

// Skills grouped by category
const SKILLS = [
  {
    group: 'Cloud Security',
    items: ['AWS IAM', 'Security Groups', 'CloudTrail', 'GuardDuty', 'IAM Identity Center', 'S3 Security'],
  },
  {
    group: 'GRC & Compliance',
    items: ['ISO 27001', 'Risk Assessment', 'Audit Documentation', 'Access Reviews', 'Policy Writing', 'SOP Development'],
  },
  {
    group: 'IT Operations',
    items: ['Endpoint Support', 'POS Systems', 'Troubleshooting', 'Vendor Coordination', 'Documentation', 'User Support'],
  },
  {
    group: 'Tools',
    items: ['AWS Console', 'Google Workspace', 'SAP Access Control', 'Airtable', 'GitHub', 'React'],
  },
]

// Certifications
const CERTIFICATIONS = [
  {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    link: '/security-plus.pdf',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    link: '/aws-ccp.pdf',
  },
  {
    name: 'ISC2 Certified in Cybersecurity (CC)',
    issuer: 'ISC2',
    link: '/isc2-cc.pdf',
  },
]


import './App.css'
const labs=['Linux & Nginx setup','Configuration failure & recovery','Ports & connection troubleshooting','DNS queries & diagnosis','Firewall & reachability']
const projects=[
{...PROJECTS[2],title:'Federated identity & SSO',category:'Identity',intro:'Replace long-lived workforce credentials with federated, read-only AWS access using Okta and SAML.',flow:['Okta user','SAML application','AWS identity provider','Read-only role']},
{...PROJECTS[0],title:'AWS security risk assessment',category:'Security',intro:'Review the security posture of a personal AWS environment and turn observations into actionable controls.',flow:['AWS account','Control review','Risk register','Recommendations']},
{...PROJECTS[1],title:'IAM governance review',category:'Identity',intro:'Evaluate group-based access and identify excessive permissions against least-privilege expectations.',flow:['Users & groups','Policy review','Event evidence','Recommendations']},
{title:'Linux service reliability',category:'Operations',intro:'Build, break and recover a local web server to practice systematic infrastructure troubleshooting.',flow:['Windows host','VirtualBox NAT','Ubuntu VM','Nginx :8080'],tools:['Ubuntu','Nginx','SSH','DNS','UFW'],description:'Configured a local Nginx service, simulated configuration and connection failures, and checked DNS, listeners and firewall reachability.',skills:['Service health','Network troubleshooting','Recovery documentation'],link:LINKS.github},
{...PROJECTS[3],title:'Portfolio deployment',category:'Operations',intro:'Maintain a professional website using version-controlled frontend code and managed hosting.',flow:['Source code','GitHub','Vercel build','Custom domain'],tools:[...PROJECTS[3].tools,'Vite','Vercel']}
]
function External({href,children,className}){return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>}
function App(){
const [filter,setFilter]=useState('All')
const [terminalCommand,setTerminalCommand]=useState('whoami')
const [menu,setMenu]=useState(false)
const [progress,setProgress]=useState(0)
useEffect(()=>{const update=()=>setProgress(window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)*100);update();window.addEventListener('scroll',update,{passive:true});const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:0.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));return()=>{observer.disconnect();window.removeEventListener('scroll',update)}},[filter])
return <div id="top" className="portfolio">
<header><div className="readingProgress" style={{width:progress+'%'}}/><div className="wrap nav"><a className="brand" href="#top"><span className="logo">ID<span>.</span></span><span><b>Insha Dosani</b><small>Cloud & Security</small></span></a><button className="mobile" onClick={()=>setMenu(!menu)} aria-expanded={menu}>Menu</button><nav className={menu?'open':''}>{[['Work','projects'],['Lab journal','labs'],['Experience','experience'],['About','about']].map(([name,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{name}</a>)}<a className="btn outline" href="#contact" onClick={()=>setMenu(false)}>Contact ↗</a></nav></div></header>
<main>
<section className="wrap hero"><div><div className="eyebrow"><i/> ATLANTA, GA / IT OPERATIONS</div><h1>Hi, I'm Insha<span className="rust">.</span></h1><h2 className="subtitle">Cloud is my next chapter.</h2><p className="lead">I’m an IT Operations Analyst building hands-on expertise in cloud infrastructure, identity and access management, and secure systems. I care about understanding how systems work — and proving it through practical labs.</p><div className="actions"><a className="btn primary" href="#projects">Explore my work ↓</a><a className="btn outline" href={LINKS.resume} download>Download résumé ↓</a></div><div className="social"><External href={LINKS.github}>GitHub ↗</External><External href={LINKS.linkedin}>LinkedIn ↗</External></div></div><aside className="heroNote interactiveTerminal" aria-label="Interactive portfolio terminal"><div className="portraitTop"><span>THE LAB / 01</span><span className="profileStatus"><i/> ONLINE</span></div><div className="labWindow"><div className="labWindowBar"><span className="windowDots"><i/><i/><i/></span><span>insha@cloud-lab:~</span><span>⌘</span></div><div className="labWindowBody"><div className="terminalPrompt"><span>$</span> {terminalCommand}</div><div className="commandOutput" key={terminalCommand} aria-live="polite">{({whoami:['Insha Dosani','IT Operations Analyst','Building expertise in Cloud & Security'],skills:['AWS · IAM · Okta · SAML','Linux · Nginx · Networking','Risk assessment · Access governance'],certs:['[✓] AWS Certified Cloud Practitioner','[✓] CompTIA Security+','[✓] ISC2 Certified in Cybersecurity'],projects:['01  AWS security risk assessment','02  IAM governance review','03  Federated identity & SSO','04  Linux service reliability','05  Portfolio deployment']})[terminalCommand].map((line,i)=><div key={line} style={{'--line-delay':i*65+'ms'}}>{line}</div>)}</div><div className="terminalPrompt terminalLast"><span>$</span> <span className="terminalCursor" aria-hidden="true"/></div></div><div className="terminalControls"><small>TRY A COMMAND</small><div className="terminalCommands">{['whoami','skills','certs','projects'].map(cmd=><button type="button" key={cmd} aria-pressed={terminalCommand===cmd} className={terminalCommand===cmd?'activeCommand':''} onClick={()=>setTerminalCommand(cmd)}>{cmd}</button>)}</div></div></div><div className="labConsoleFooter"><h3>Built. Tested. Documented.</h3><a href="#projects" className="doclink">Explore the evidence ↗</a></div></aside></section>
<div className="wrap metrics"><div><b>3</b> Industry certifications</div><div><b>5</b> Documented Linux labs</div><div><b>MS IT</b> Kennesaw State University</div></div>
<section className="wrap section" id="projects"><div className="sectionHead reveal"><div><div className="eyebrow">01 / SELECTED WORK</div><h2>Projects with proof.</h2></div><p>Personal labs and practical builds, with documented implementations and evidence.</p></div><div className="filters">{['All','Identity','Security','Operations'].map(x=><button key={x} aria-pressed={filter===x} className={filter===x?'selected':''} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="projects">{projects.map((p,i)=> (filter==='All'||p.category===filter)&&<article key={p.title} className={'case reveal '+(i===0?'featured':'')}><div className="caseTop"><span>{['i','ii','iii','iv','v'][i]} / {p.category.toUpperCase()}</span><span>{i===0?'FEATURED':'CASE STUDY'}</span></div><h3>{p.title}</h3><p>{p.intro}</p><div className="flow">{p.flow.map((f,j)=><span className="flowPart" key={f}>{j>0&&<span>→</span>}<span className="node">{f}</span></span>)}</div><div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div><details><summary>Implementation & validation</summary><p>{p.description}</p><p><b>Skills demonstrated:</b> {p.skills.join(' · ')}</p></details><External className="doclink" href={p.link}>View documentation ↗</External></article>)}</div></section>
<section className="journal" id="labs"><div className="wrap two section reveal"><div><div className="eyebrow">02 / LEARNING JOURNAL</div><h2>Learning by breaking things.</h2><p className="lead">My guided local Linux labs connect service health, network reachability and troubleshooting. Each write-up records actual results, mistakes and recovery steps.</p><External className="btn outline" href={LINKS.github}>Open lab repository ↗</External></div><div>{labs.map((n,i)=><External className="lab" key={n} href={LINKS.github}><span>0{i+1}</span><b>{n}</b><span>↗</span></External>)}</div></div></section>
<section className="wrap section" id="experience"><div className="sectionHead reveal"><div><div className="eyebrow">03 / PROFESSIONAL BACKGROUND</div><h2>Operations is the foundation.</h2></div><p>Practical troubleshooting, dependable support and clear documentation.</p></div>{EXPERIENCE.map((e,i)=><article className="job reveal" key={e.title}><div><b className="rust">{i===0?'Apr 2026 – Present':'May – Dec 2023'}</b><h3>{i===1?'IT Admin & System Support Intern':e.title}</h3><p>{e.company}</p></div><div>{(i===0?['Troubleshoot endpoint, POS, system and network issues; coordinate escalation and vendor support.','Support device provisioning, inventory, system resets and secure operational workflows.','Maintain documentation and contribute to process improvements.']:['Supported Windows systems, user provisioning, access reviews and asset tracking.','Assisted ISO 27001 audit readiness through evidence collection and SOP documentation.']).map(t=><p key={t}>{t}</p>)}<p>{e.description}</p><div className="tags">{e.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</section>
<section className="wrap section two about reveal" id="about"><div><div className="eyebrow">04 / ABOUT ME</div><h2>Curiosity, with a practical mindset.</h2><div className="bioLayout"><figure className="bioPortrait"><img src="/headshot.png" alt="Professional headshot of Insha Dosani" loading="lazy"/><figcaption>Insha Dosani · Atlanta, GA</figcaption></figure><div className="bioCopy"><p className="lead">I hold a master’s degree in Information Technology and work in IT operations. My next step is a cloud-focused role where I can deepen my infrastructure and identity skills, while bringing an existing foundation in security and governance. I document what I build, validate what works, and distinguish personal lab experience from production experience.</p><div className="education"><h3>Education</h3><p><b>M.S. Information Technology</b><br/>Kennesaw State University · 2025<br/><b>B.S. Computer Science</b><br/>University of Mumbai · 2023</p></div></div></div></div><aside className="toolkit" id="skills"><h3>Technical toolkit</h3>{[{group:'Cloud, security & identity',items:[...new Set([...SKILLS[0].items,'SAML','Okta','MFA','RBAC'])]},{group:'Infrastructure & IT operations',items:[...new Set(['Linux','Nginx','SSH','DNS','UFW','HTTP',...SKILLS[2].items])]},{group:'Governance & compliance',items:[...SKILLS[1].items,'Risk Registers','Evidence Collection']},SKILLS[3]].map(g=><div key={g.group}><h4>{g.group}</h4><p>{g.items.join(' · ')}</p></div>)}</aside></section>
<section className="wrap section credentials" id="certifications"><div className="eyebrow">05 / CREDENTIALS</div><h2>Certified foundations.</h2><div className="certs">{[CERTIFICATIONS[1],CERTIFICATIONS[0],CERTIFICATIONS[2]].map(c=><article className="case reveal" key={c.name}><div className="eyebrow">{c.issuer}</div><h3>{c.name}</h3><External className="doclink" href={c.link}>View certificate ↗</External></article>)}</div></section>
<section className="wrap" id="contact"><div className="contact reveal"><div className="eyebrow">06 / LET’S CONNECT</div><h2>Let's talk cloud<span className="rust">.</span></h2><p>I'm interested in cloud operations, cloud support, IAM and cloud security opportunities.</p><div className="actions"><a className="btn light" href={LINKS.email}>Email me ↗</a><External className="btn outline" href={LINKS.linkedin}>LinkedIn ↗</External><a id="resume" className="btn outline" href={LINKS.resume} download>Résumé ↓</a></div></div></section>
</main><footer className="wrap"><span>© {new Date().getFullYear()} Insha Dosani · Atlanta, GA</span><span>React · GitHub · Vercel</span><a href="#top">Back to top ↑</a></footer></div>}
export default App
