import { useState } from 'react'

// ============================================================
// EDIT YOUR LINKS HERE — replace "#" with your real URLs later
// ============================================================
const LINKS = {
  github: 'https://github.com/insha-projects/cloud-grc-portfolio',
  linkedin: 'https://www.linkedin.com/in/insha-dosani/',
  email: 'mailto:inshadosani7@gmail.com',      // use "mailto:you@email.com" when ready
  resume: '/resume.pdf',     // link to your PDF file (e.g. "/resume.pdf")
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
    company: 'Mobile Care',
    focus: [
      'POS systems support and troubleshooting',
      'Endpoint support and user assistance',
      'Technical documentation and knowledge base updates',
      'Vendor coordination and IT operations',
    ],
  },
  {
    title: 'IT Admin Intern',
    company: 'Maxwell Energy Systems',
    focus: [
      'ISO 27001 support and compliance activities',
      'SOP documentation and internal audit support',
      'SAP Access Control administration',
      'Google Workspace and Airtable management',
    ],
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
    link: '#',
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white scroll-smooth">

      {/* ==================== NAVIGATION ==================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f1a]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <a href="#" className="text-lg font-semibold text-white">
            Insha Dosani
          </a>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-slate-300 hover:text-blue-400 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden text-slate-300 hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <ul className="md:hidden border-t border-slate-800 bg-[#0a0f1a] px-4 py-4 space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block text-slate-300 hover:text-blue-400 transition-colors py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* ==================== HERO ==================== */}
      <section id="home" className="relative overflow-hidden bg-slate-800 px-4 py-24 text-white sm:px-6">
      <div
  className="absolute inset-0 bg-cover bg-center opacity-100"
  style={{ backgroundImage: "url('/hero-bg.jpeg')" }}
></div>

<div className="absolute inset-0 bg-slate-800/25"></div>
<div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm uppercase tracking-widest mb-4">
            IT & Cloud Security Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Insha Dosani
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
            IT Operations, Cloud Security, and GRC — backed by hands-on AWS projects
            and compliance-focused documentation.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
            >
              View Projects
            </a>
            <a
              href={LINKS.resume}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium border border-slate-700 transition-colors"
            >
              Download Resume
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium border border-slate-700 transition-colors"
            >
              GitHub
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium border border-slate-700 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT ==================== */}
      <section id="about" className="py-20 px-4 sm:px-6 bg-[#172642]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">About</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-slate-700 transition-colors">
            <p className="text-slate-300 leading-relaxed mb-4">
              I am an IT and cybersecurity professional focused on Cloud Security, Governance,
              Risk, and Compliance (GRC). I combine operational IT experience with a growing
              portfolio of hands-on cloud security work.
            </p>
            <p className="text-slate-300 leading-relaxed mb-4">
              I hold an MS in Information Technology and have practical experience in IT
              operations, including endpoint support, system troubleshooting, and vendor
              coordination. My GRC exposure includes ISO 27001 support, audit documentation,
              SOP development, and access control reviews.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Through hands-on AWS security projects — including risk assessments, IAM
              least-privilege reviews, and federated identity implementation — I apply
              compliance-minded thinking to real cloud environments.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCE ==================== */}
      <section id="experience" className="py-20 px-4 sm:px-6 bg-[#081827]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Experience</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="grid gap-6 md:grid-cols-2">
            {EXPERIENCE.map((job) => (
              <div
                key={job.company}
                className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5 transition-all"
              >
                <h3 className="text-xl font-semibold text-white mb-1">{job.title}</h3>
                <p className="text-blue-400 mb-4">{job.company}</p>
                <ul className="space-y-2">
                  {job.focus.map((item) => (
                    <li key={item} className="text-slate-300 text-sm flex items-start gap-2">
                      <span className="text-violet-400 mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROJECTS ==================== */}
      <section id="projects" className="py-20 px-4 sm:px-6 bg-[#172642]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
  <a
    key={project.title}
    href={project.link}
    target="_blank"
    rel="noreferrer"
    className="rounded-2xl border border-slate-800 bg-slate-800/70 p-8 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-slate-800"
  >
    <h3 className="text-xl font-semibold text-white">
      {project.title}
    </h3>

    <p className="mt-4 text-sm leading-7 text-slate-300">
      {project.description}
    </p>

    <div className="mt-5 flex flex-wrap gap-2">
      {project.tools.map((tool) => (
        <span
          key={tool}
          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
        >
          {tool}
        </span>
      ))}
    </div>

    <p className="mt-5 text-sm font-medium text-blue-400">
      View Project →
    </p>
  </a>
))}
          </div>
        </div>
      </section>

      {/* ==================== SKILLS ==================== */}
      <section id="skills" className="py-20 px-4 sm:px-6 bg-[#081827]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Skills</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((skillGroup) => (
              <div
                key={skillGroup.group}
                className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors"
              >
                <h3 className="text-lg font-semibold text-violet-400 mb-4">{skillGroup.group}</h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill) => (
                    <li key={skill} className="text-slate-300 text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CERTIFICATIONS ==================== */}
      <section id="certifications" className="py-20 px-4 sm:px-6 bg-[#172642]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Certifications</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="grid gap-4 sm:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.name}
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-slate-800 bg-slate-800/70 p-6 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-slate-800"
              >
            <p className="text-lg font-semibold text-white">{cert.name}</p>
            <p className="mt-2 text-sm text-slate-400">{cert.issuer}</p>
            <p className="mt-4 text-sm font-medium text-blue-400">View Certificate →</p>
          </a>
          ))}
          </div>
        </div>
      </section>

      {/* ==================== RESUME ==================== */}
      <section id="resume" className="py-20 px-4 sm:px-6 bg-[#081827]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-2">Resume</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8 mx-auto"></div>

          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Download my resume for a detailed overview of my education, experience,
            certifications, and cloud security projects.
          </p>

          <a
            href={LINKS.resume}
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* ==================== CONTACT ==================== */}
      <section id="contact" className="py-20 px-4 sm:px-6 bg-[#172642]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Contact</h2>
          <div className="w-12 h-1 bg-red-500 rounded mb-8"></div>

          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href={LINKS.email}
              className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-blue-500/40 transition-colors group"
            >
              <p className="text-blue-400 text-sm mb-2">Email</p>
              <p className="text-slate-300 group-hover:text-white transition-colors">
                Get in touch
              </p>
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-blue-500/40 transition-colors group"
            >
              <p className="text-blue-400 text-sm mb-2">LinkedIn</p>
              <p className="text-slate-300 group-hover:text-white transition-colors">
                Connect with me
              </p>
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 text-center hover:border-blue-500/40 transition-colors group"
            >
              <p className="text-blue-400 text-sm mb-2">GitHub</p>
              <p className="text-slate-300 group-hover:text-white transition-colors">
                View my projects
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-8 px-4 sm:px-6 border-t border-slate-800 bg-[#081827]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-sm">
            Built with React, Tailwind CSS, GitHub, and AWS Amplify. 
          </p>
          <p className="text-slate-500 text-sm mt-2">
            © {new Date().getFullYear()} Insha Dosani. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default App
