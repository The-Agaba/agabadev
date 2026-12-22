import { useEffect, useMemo, useState } from 'react'
import heroPhoto from './img/hero-photo.png'
import profilePhoto from './img/profile-photo.png'
import residenceShot from './img/project-screens/the-residence.png'
import occassiaShot from './img/project-screens/occassia.png'
import mchomvuShot from './img/project-screens/mchomvu.png'
import monrayShot from './img/project-screens/monray.png'
import javascriptIcon from './img/icons/javascript.svg'
import pythonIcon from './img/icons/python.svg'
import javaIcon from './img/icons/java.svg'
import reactIcon from './img/icons/react.svg'
import htmlIcon from './img/icons/html5.svg'
import gitIcon from './img/icons/git.svg'
import typescriptIcon from './img/icons/typescript.svg'
import './styles/App.css'

const GITHUB_USER = 'The-Agaba'
const GITHUB_PROFILE = `https://github.com/${GITHUB_USER}`
const EMAIL = 'collinraymund403@gmail.com'
const WHATSAPP = 'https://wa.me/255757219157'

const navItems = [
  { label: 'About', id: 'about' }, { label: 'Stack', id: 'skills' }, { label: 'Live work', id: 'work' },
  { label: 'GitHub', id: 'github' }, { label: 'Contact', id: 'contact' }
]

const liveProjects = [
  { key: 'the-residence', title: 'The Residence', eyebrow: 'Interactive 3D digital twin', description: 'A responsive Three.js house model with walk mode, blueprint mode, room labels, lighting, and measurement tools.', tags: ['Three.js', 'JavaScript', 'Vercel'], liveUrl: 'https://the-residence-ten.vercel.app/', tone: 'residence', mark: '3D', detail: 'Orbit · Walk · Blueprint', screenshot: residenceShot },
  { key: 'occassia', title: 'Occassia', eyebrow: 'Event access platform', description: 'A calm guest experience platform for event setup, digital invitations, NFC check-in, and live attendance monitoring.', tags: ['React', 'NFC', 'Realtime'], liveUrl: 'https://occassia.vercel.app/', tone: 'occassia', mark: 'O', detail: 'Live gate · Guest list', screenshot: occassiaShot },
  { key: 'mchomvu-design', title: 'Mchomvu Design', eyebrow: 'The Residence II · 3D digital twin', description: 'A navigable residential experience for exploring the Mr. Mchomvu residence through rooms, floor maps, lighting, and interactive controls.', tags: ['3D UI', 'Architecture', 'Vercel'], liveUrl: 'https://mchomvudesign.vercel.app/', tone: 'residence-two', mark: 'II', detail: 'Orbit · Rooms · Floor map', screenshot: mchomvuShot },
  { key: 'monray', title: 'MonRay Housing Project', eyebrow: '3D floor plan workspace', description: 'An interactive housing plan that turns a spatial brief into a readable, navigable 3D experience.', tags: ['3D UI', 'Floor plan', 'GitHub Pages'], liveUrl: 'https://the-agaba.github.io/MonRay_Plaza_3D/', tone: 'monray', mark: 'M', detail: 'Plan · Space · Form', screenshot: monrayShot }
]

const skills = [
  ['JavaScript', 'Interactive web experiences', 'JavaScript'], ['Python', 'Backend and scripting', 'Python'], ['Java', 'Object-oriented systems', 'Java'],
  ['React', 'Component-driven interfaces', 'React'], ['HTML / CSS', 'Responsive visual systems', 'HTML'], ['Git', 'Version control and delivery', 'Git']
]
const education = [
  ['2024 - Present', 'BSc. Software Engineering', 'University of Dodoma'], ['2022 - 2024', 'Advanced Level', 'Iyunga Technical'], ['2018 - 2021', 'Ordinary Level', 'Bukoba Secondary']
]

function scrollToSection(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
function ArrowIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" /></svg> }
function GithubIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.48c.5.09.68-.22.68-.48v-1.67c-2.78.6-3.37-1.17-3.37-1.17-.46-1.17-1.12-1.48-1.12-1.48-.92-.63.07-.61.07-.61 1.02.07 1.56 1.04 1.56 1.04.9 1.55 2.34 1.1 2.91.84.09-.66.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.56 1.41.21 2.45.1 2.71.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.68-4.57 4.93.36.31.67.92.67 1.86v2.76c0 .26.18.57.69.48A10 10 0 0 0 12 2Z" /></svg> }
function MailIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg> }
function WhatsAppIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.7 7.4L4 20l1.1-3.1A8.5 8.5 0 1 1 20 11.5Z" /><path d="M8.5 8.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2.1.4-.1.6l-.5.6c.4.8 1 1.4 1.8 1.8l.6-.5c.2-.2.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.5.3-1.2.4-1.8.2-1.2-.3-2.4-1-3.4-2s-1.7-2.2-2-3.4c-.2-.6-.1-1.3.2-1.8Z" /></svg> }
function SunIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg> }
function MoonIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 9.5 9.5 0 1 0 20.5 15.5Z" /></svg> }

function ProjectPreview({ project }) {
  return <div className={`project-preview preview-${project.tone}`} aria-label={`${project.title} UI preview`}>
    <img className="project-screenshot" src={project.screenshot} alt={`${project.title} project UI screenshot`} />
  </div>
}

function ProjectCard({ project }) {
  return <article className="project-card">
    <ProjectPreview project={project} />
    <div className="project-card-body"><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.liveUrl && <div className="project-actions"><a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Open live project <ArrowIcon /></a></div>}</div>
  </article>
}

const languageIcons = { JavaScript: javascriptIcon, TypeScript: typescriptIcon, Python: pythonIcon, Java: javaIcon, React: reactIcon, HTML: htmlIcon, CSS: htmlIcon, Git: gitIcon }
function LanguageIcon({ language }) { return <img className="language-icon" src={languageIcons[language] || gitIcon} alt="" aria-hidden="true" /> }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [activeSection, setActiveSection] = useState('hero')
  const [githubRepos, setGithubRepos] = useState([])
  const [githubState, setGithubState] = useState('loading')
  const [pointer, setPointer] = useState({ x: 50, y: 35, tiltX: 0, tiltY: 0 })

  useEffect(() => { const storedTheme = window.localStorage.getItem('portfolio-theme'); if (storedTheme === 'dark' || storedTheme === 'light') setTheme(storedTheme) }, [])
  useEffect(() => { document.documentElement.dataset.theme = theme; window.localStorage.setItem('portfolio-theme', theme) }, [theme])
  useEffect(() => {
    let frame
    const handleMove = (event) => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => setPointer({ x: (event.clientX / window.innerWidth) * 100, y: (event.clientY / window.innerHeight) * 100, tiltX: ((event.clientY / window.innerHeight) - .5) * -4, tiltY: ((event.clientX / window.innerWidth) - .5) * 5 })) }
    window.addEventListener('pointermove', handleMove, { passive: true }); return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', handleMove) }
  }, [])
  useEffect(() => {
    const sections = ['hero', ...navItems.map((item) => item.id)].map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)), { rootMargin: '-35% 0px -55% 0px', threshold: 0 })
    sections.forEach((section) => observer.observe(section)); return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const revealItems = [...document.querySelectorAll('main > section:not(.hero), .expertise-grid article, .project-card, .education-grid article, .repo-card, .split-photo, .split-copy, .contact-section > div')]
    revealItems.forEach((element, index) => { element.classList.add('reveal-item'); element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`) })
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target) } }), { rootMargin: '0px 0px -10% 0px', threshold: .12 })
    revealItems.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    let cancelled = false
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, { headers: { Accept: 'application/vnd.github+json' } }).then((response) => { if (!response.ok) throw new Error('GitHub request failed'); return response.json() }).then((repos) => { if (cancelled) return; setGithubRepos(repos.filter((repo) => !repo.fork && !repo.archived)); setGithubState('ready') }).catch(() => !cancelled && setGithubState('error'))
    return () => { cancelled = true }
  }, [])

  const visibleRepos = useMemo(() => githubRepos.filter((repo) => !liveProjects.some((project) => project.key === repo.name || project.key.replaceAll('-', '_') === repo.name)), [githubRepos])
  const githubLanguages = useMemo(() => [...new Set(githubRepos.map((repo) => repo.language).filter(Boolean))], [githubRepos])
  const go = (id) => { scrollToSection(id); setMenuOpen(false) }
  const motionStyle = { '--pointer-x': `${pointer.x}%`, '--pointer-y': `${pointer.y}%`, '--tilt-x': `${pointer.tiltX}deg`, '--tilt-y': `${pointer.tiltY}deg` }

  return <div className="site-shell" style={motionStyle}>
    <div className="aurora aurora-one" aria-hidden="true" /><div className="aurora aurora-two" aria-hidden="true" /><div className="cursor-glow" aria-hidden="true" /><div className="cursor-dot" aria-hidden="true" /><div className="cursor-ring" aria-hidden="true" />
    <div className="scroll-progress" aria-hidden="true" />
    <header className="site-header"><button className="brand-mark" type="button" onClick={() => go('hero')} aria-label="Go to home"><span>CA</span><b>Collin Agaba</b></button><nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">{navItems.map((item) => <a key={item.id} className={activeSection === item.id ? 'is-active' : ''} href={`#${item.id}`} onClick={(event) => { event.preventDefault(); go(item.id) }}>{item.label}</a>)}</nav><div className="header-actions"><a className="header-email" href={`mailto:${EMAIL}`} aria-label="Email Collin"><MailIcon /><span>Say hello</span></a><button className="theme-button" type="button" onClick={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? <MoonIcon /> : <SunIcon />}</button><button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span /><span /></button></div></header>
    <main>
      <section className="hero" id="hero"><div className="hero-copy hero-copy-left"><p className="micro-label code-label">&lt;/&gt; Coder first</p><h1>&lt;code/&gt;</h1><p>Backend Developer who builds reliable systems with an eye for UI design.</p></div><div className="hero-portrait"><div className="portrait-glow" /><div className="portrait-wire" /><img src={heroPhoto} alt="Collin Agaba Raymund" /><div className="portrait-label portrait-label-top">Available for work</div><div className="portrait-label portrait-label-bottom">The-Agaba / 2026</div></div><div className="hero-copy hero-copy-right"><p className="micro-label">Visual instinct</p><h1>{`{+ design}`}</h1><p>Clear interfaces, expressive details, and web experiences that stay useful.</p><span className="code-snippet">&lt;build /&gt;</span></div><div className="hero-intro"><p className="micro-label">Hi, I&apos;m Collin Agaba Raymund</p><h2>I design and build practical web apps.</h2><p>Software engineering student and backend-minded builder, turning real-world questions into dependable products with a thoughtful interface.</p><div className="hero-buttons"><button className="button button-bright" type="button" onClick={() => go('work')}>See live projects <ArrowIcon /></button><a className="button button-outline" href={`mailto:${EMAIL}`}>Start a conversation <ArrowIcon /></a></div></div></section>
      <section className="intro-band" id="about"><div className="section-kicker">A little about me</div><div className="intro-band-grid"><h2>Code first.<br />Human always.</h2><div><p>I&apos;m a software engineering student at the University of Dodoma. I enjoy taking an idea, finding the clearest path through it, and turning it into a working product.</p><p>My center of gravity is backend development, but I care about the surface too: the small interactions, visual hierarchy, and details that make software feel natural.</p></div></div></section>
      <section className="expertise-section" id="skills"><div className="section-heading"><div><p className="section-kicker">My stack</p><h2>Systems, interfaces,<br />and the space between.</h2></div><p>I work from the logic outward: reliable services, useful data, and a considered interface that helps people finish what they came to do.</p></div><div className="expertise-grid"><article><span className="expertise-number">01</span><h3>Backend developer</h3><p>I build APIs, workflows, and software foundations that keep products dependable as they grow.</p><strong>Python · Java · APIs · PostgreSQL</strong></article><article><span className="expertise-number">02</span><h3>Web builder</h3><p>I connect the system to the browser with responsive layouts, reusable components, and careful interaction.</p><strong>React · JavaScript · HTML · CSS</strong></article><article><span className="expertise-number">03</span><h3>UI-aware thinker</h3><p>I use design as a way to remove friction: clear structure, good feedback, and interfaces that feel alive.</p><strong>Systems · UI · UX · Motion</strong></article></div><div className="skill-pills">{skills.map(([name, detail, language]) => <span key={name}><LanguageIcon language={language} />{name}<small>{detail}</small></span>)}</div></section>
      <section className="work-section" id="work"><div className="section-heading work-heading"><div><p className="section-kicker">Live projects</p><h2>Some of my recent work.</h2></div><p>Four live builds, shown with their interface language up front. Open a project to see the interaction and the product in motion.</p></div><div className="projects-grid live-grid">{liveProjects.map((project) => <ProjectCard key={project.key} project={project} />)}</div></section>
      <section className="split-section"><div className="split-photo"><img src={profilePhoto} alt="Collin Agaba Raymund" /></div><div className="split-copy"><p className="section-kicker">The person behind the work</p><h2>Useful beats flashy.</h2><p>My favorite projects start with a real question: what would make this easier for someone? That question keeps the work human while the code keeps it dependable.</p><div className="stat-row"><div><strong>06</strong><span>core technologies</span></div><div><strong>∞</strong><span>ideas to explore</span></div><div><strong>01</strong><span>curious builder</span></div></div></div></section>
      <section className="education-section"><div className="section-kicker">The journey so far</div><div className="education-grid">{education.map(([period, title, place]) => <article key={title}><span>{period}</span><h3>{title}</h3><p>{place}</p></article>)}</div></section>
      <section className="github-section" id="github"><div className="section-heading"><div><p className="section-kicker">Open source trail</p><h2>More experiments,<br />in one place.</h2></div><a className="text-link" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">Open full GitHub profile <ArrowIcon /></a></div>{githubState === 'loading' && <p className="github-status">Loading the latest public repositories…</p>}{githubState === 'error' && <p className="github-status">GitHub is unavailable right now. <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">Browse the profile directly.</a></p>}{githubState === 'ready' && <><div className="github-languages" aria-label="Languages used across GitHub">{githubLanguages.map((language) => <span key={language}><LanguageIcon language={language} />{language}</span>)}</div><div className="repo-grid">{visibleRepos.slice(0, 6).map((repo) => <article className="repo-card" key={repo.id}><div className="repo-top"><span><LanguageIcon language={repo.language} />{repo.language || 'Code'}</span><span>★ {repo.stargazers_count}</span></div><h3>{repo.name.replaceAll('_', ' ')}</h3><p>{repo.description || 'A project from my public GitHub workspace.'}</p><a className="text-link" href={repo.homepage || repo.html_url} target="_blank" rel="noreferrer">{repo.homepage ? 'Visit live project' : 'View repository'} <ArrowIcon /></a></article>)}</div></>}</section>
      <section className="contact-section" id="contact"><div><p className="section-kicker">Have a project in mind?</p><h2>Let&apos;s make<br />something useful.</h2></div><div><p>I&apos;m open to conversations about backend systems, web apps, student tools, and opportunities to keep growing as a developer.</p><div className="contact-actions"><a className="button button-bright" href={`mailto:${EMAIL}`}><MailIcon /> Email me</a><a className="button button-outline" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Open WhatsApp"><WhatsAppIcon /> WhatsApp</a></div></div></section>
    </main>
    <footer className="site-footer"><span>Handcrafted by Collin Agaba Raymund</span><span>© 2026</span><a href={GITHUB_PROFILE} target="_blank" rel="noreferrer"><GithubIcon /> The-Agaba</a></footer>
  </div>
}
