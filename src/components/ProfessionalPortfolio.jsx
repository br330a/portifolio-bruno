import { useEffect, useRef, useState } from 'react'
import { profile, selectedProjects, skillGroups } from '../data/portfolio.js'
import { projectPath } from '../data/routes.js'
import { contact } from '../data/contact.js'
import { projectImages } from '../data/projectImages.js'
import './ProfessionalPortfolio.css'

function SocialIcon({ type }) {
  if (type === 'github') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.15 1.72 1.15 1 .17 2.22.77 3.27.3.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.24 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.78 1.15 1.79 1.15 3.02 0 4.31-2.63 5.26-5.14 5.54.4.35.76 1.03.76 2.08v3.74c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
  if (type === 'linkedin') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7A1.75 1.75 0 1 1 6.5 4.2a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.5-.5-2.2-1.6-2.2-1.2 0-1.9.8-1.9 2.2V19h-3V9h3v1.3a3.4 3.4 0 0 1 3-1.5c2.3 0 3.5 1.4 3.5 4V19Z"/></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
}

function EmailContact() {
  const [copyStatus, setCopyStatus] = useState('')
  const detailsRef = useRef(null)

  useEffect(() => {
    function closeOutside(event) {
      const details = detailsRef.current
      if (details?.open && !details.contains(event.target)) details.open = false
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyStatus('E-mail copiado!')
    } catch {
      setCopyStatus('Selecione o endereço acima para copiar.')
    }
  }

  return <details ref={detailsRef} className="email-contact" onToggle={(event) => { if (!event.currentTarget.open) setCopyStatus('') }} onBlur={(event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
  }} onKeyDown={(event) => {
    if (event.key === 'Escape') {
      event.currentTarget.open = false
      event.currentTarget.querySelector('summary')?.focus()
    }
  }}>
    <summary aria-label="Opções de contato por e-mail" title="E-mail"><SocialIcon type="email" /></summary>
    <div className="email-contact-panel">
      <strong>Entre em contato por e-mail</strong>
      <p className="email-contact-address">{contact.email}</p>
      <a href={contact.mailto}>Abrir aplicativo de e-mail</a>
      <a href={contact.gmail} target="_blank" rel="noopener noreferrer">Abrir no Gmail ↗</a>
      <button type="button" onClick={copyEmail}>Copiar endereço</button>
      <p className="email-contact-status" role="status">{copyStatus}</p>
    </div>
  </details>
}

export function SocialLinks() {
  return <div className="social-links" aria-label="Contatos profissionais">
    <EmailContact />
    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><SocialIcon type="github" /></a>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><SocialIcon type="linkedin" /></a>
  </div>
}

const covers = {
  'advanced-pilates': { word: 'Advanced', line: 'PILATES & FISIOTERAPIA', mark: 'AP' },
  amparo: { word: 'Amparo', line: 'VISÃO COMPUTACIONAL', mark: 'A' },
  'minitti-crm': { word: 'Minitti CRM', line: 'GESTÃO COMERCIAL', mark: 'M' },
  studylens: { word: 'StudyLens', line: 'IA APLICADA À EDUCAÇÃO', mark: 'S' },
  isite: { word: 'ISITE Finanças', line: 'GESTÃO FINANCEIRA', mark: 'I' },
  ritmo: { word: 'RITMO', line: 'ORGANIZAÇÃO PESSOAL', mark: 'R' },
}

function ProjectCover({ project }) {
  const cover = covers[project.id]
  const image = projectImages[project.id]
  if (image) return <div className={`portfolio-cover cover-screenshot cover-project-image cover-${project.id}${image.portrait ? ' cover-portrait' : ''}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></div>
  if (project.id === 'minitti-crm') return <div className="portfolio-cover cover-screenshot"><img src="/projects/minitti-crm-redacted.webp" alt="Captura real da central diária do Minitti CRM com dados operacionais ocultados" loading="lazy" decoding="async" width="1320" height="486" /><span>Dados operacionais ocultados</span></div>
  return <div className={`portfolio-cover cover-${project.id}`} aria-hidden="true"><span className="cover-mark">{cover.mark}</span><div><strong>{cover.word}</strong><span>{cover.line}</span></div><i /></div>
}

function ProjectCard({ project }) {
  return <article className="portfolio-card">
    <a className="portfolio-card-cover" href={projectPath(project.id)} aria-label={`Conhecer ${project.name}`}><ProjectCover project={project} /></a>
    <div className="portfolio-card-body">
      {projectImages[project.id]?.caption && <p className="project-image-caption">{projectImages[project.id].caption}</p>}
      <p className="project-kind">{project.kind}</p>
      <h3><a href={projectPath(project.id)}>{project.name}</a></h3>
      <p className="project-summary">{project.description}</p>
      <a className="project-detail-link" href={projectPath(project.id)}>Conhecer projeto <span aria-hidden="true">↗</span></a>
    </div>
  </article>
}

export function HomePage() {
  return <>
    <section className="hero-section home-hero">
      <div className="container home-hero-grid">
        <div className="hero-content">
          <p className="eyebrow"><span className="status-dot"/> Engenharia de Software · FIAP</p>
          <h1>Olá, sou <em>Bruno.</em></h1>
          <p className="hero-description">Desenvolvo soluções digitais com foco em funcionalidade, qualidade e experiência do usuário.</p>
          <p className="home-availability">Estudante de Engenharia de Software · Aberto a estágios</p>
          <div className="hero-buttons"><a className="button button-primary" href="/projetos/">Ver projetos <span aria-hidden="true">↗</span></a><a className="button button-outline" href={profile.resume} target="_blank" rel="noopener noreferrer">Currículo (PDF) <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="home-portrait"><img src="/about/bruno-profile.jpg" alt="Retrato de Bruno Minitti" width="320" height="320" fetchPriority="high" decoding="async" /></div>
      </div>
    </section>
    <section className="section home-projects" aria-labelledby="home-projects-title">
      <div className="container"><div className="section-header"><div><p className="eyebrow">PORTFÓLIO</p><h2 id="home-projects-title">Projetos selecionados.</h2></div><a className="inline-link" href="/projetos/">Ver todos os projetos ↗</a></div>
      <div className="portfolio-card-grid">{selectedProjects.slice(0, 3).map(project => <ProjectCard key={project.id} project={project} />)}</div></div>
    </section>
    <section className="home-contact" id="contato"><div className="container home-contact-inner"><div><h2>Vamos conversar?</h2><p>Sobre uma oportunidade, colaboração ou um novo site.</p></div><div className="home-contact-actions"><a className="button button-primary" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Entrar em contato pelo WhatsApp">Entrar em contato ↗</a><a className="button button-outline" href="/servicos/">Conhecer meus serviços ↗</a></div></div></section>
  </>
}

const filters = ['Todos', 'Acadêmicos', 'Pessoais', 'Comerciais']
function category(project) {
  if (project.kind.includes('acadêmico')) return 'Acadêmicos'
  if (project.kind.includes('pessoal')) return 'Pessoais'
  return 'Comerciais'
}
export function ProjectsPage() {
  const [filter, setFilter] = useState('Todos')
  const visible = selectedProjects.filter(project => filter === 'Todos' || category(project) === filter)
  return <section className="container page-intro project-page"><p className="eyebrow">PORTFÓLIO</p><h1>Projetos.</h1><p className="page-lead">Trabalhos acadêmicos, sistemas pessoais e experiências com clientes. Conheça as soluções e minhas contribuições.</p>
    <div className="project-filters" role="group" aria-label="Filtrar projetos">{filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
    <p className="project-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'projeto' : 'projetos'}</p>
    <div className="portfolio-card-grid">{visible.map(project => <ProjectCard key={project.id} project={project} />)}</div>
    <p className="project-more">Quer conhecer também as demonstrações comerciais? <a className="inline-link" href="/servicos/#demonstracoes">Explore meus serviços ↗</a></p>
  </section>
}

export function ProjectPage({ project }) {
  return <article className="container page-intro project-detail-page">
    <a className="detail-back" href="/projetos/">← Todos os projetos</a>
    <p className="eyebrow">{project.kind}</p><h1>{project.name}.</h1><p className="page-lead">{project.description}</p>
    <div className="detail-cover"><ProjectCover project={project}/></div>
    {projectImages[project.id]?.caption && <p className="project-image-caption detail-image-caption">{projectImages[project.id].caption}</p>}
    <div className="project-detail-grid"><div><h2>Minha contribuição</h2><p>{project.contribution}</p>{project.evidence && <><h2>Resultados e contexto</h2><p>{project.evidence}</p></>}</div><aside><h2>Tecnologias do projeto</h2><ul className="professional-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><div className="detail-links">{project.links.map(link => <a className="button button-outline" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}{!project.links.length && <p className="project-private">Projeto privado. Não disponibilizo dados nem acesso público à aplicação.</p>}</div></aside></div>
    <a className="inline-link" href="/projetos/">Explorar outros projetos ↗</a>
  </article>
}

export function AboutPage() {
  return <section className="container page-intro about-page"><p className="eyebrow">SOBRE MIM</p><h1>Da robótica ao software.</h1><div className="about-intro"><img src="/about/bruno-profile.jpg" alt="Retrato de Bruno Minitti" width="128" height="128" decoding="async"/><div><p>Sou Bruno Minitti, estudante de Engenharia de Software na FIAP e desenvolvedor web independente de Jundiaí, SP. Gosto de transformar problemas em soluções funcionais, com atenção à usabilidade, testes e qualidade.</p><p>Busco minha primeira oportunidade de estágio em tecnologia, enquanto continuo desenvolvendo projetos independentes.</p><a className="inline-link" href={profile.resume} target="_blank" rel="noopener noreferrer">Acessar currículo (PDF) ↗</a></div></div>
    <div className="about-detail-grid" id="carreira"><div><h2>Minha trajetória</h2><div className="career-timeline"><article><span>2026 — 2029 (previsão)</span><h3>Engenharia de Software · FIAP</h3><p>Bacharelado em andamento, com projetos de software, inteligência artificial, requisitos e qualidade.</p></article><article><span>2025 — atual</span><h3>Mentor voluntário · Alta Voltagem FTC</h3><p>Ensino de fundamentos de programação, pensamento computacional e apoio estratégico. A equipe conquistou o Inspire Award no Run for the Robots Premier Event, Kentucky, EUA, em 2026.</p><a className="inline-link" href="https://ftc-events.firstinspires.org/2025/team/25706" target="_blank" rel="noopener noreferrer">Registro oficial ↗</a></article><article><span>2019 — 2025</span><h3>Programador · Robótica competitiva</h3><p>BIOS, Elétron e Alta Voltagem (TBR, FLL e FTC). Java, sensores, sistemas autônomos, PID, odometria e testes. Participação na criação da equipe FTC #25706.</p></article></div></div><div className="career-skills"><h2>Conhecimentos técnicos</h2><p>Tecnologias e fundamentos que utilizo em projetos, com diferentes níveis de autonomia.</p>{skillGroups.map(group => <div className="career-skill-group" key={group.title}><h3>{group.title}</h3><ul className="professional-tags">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}<p className="about-languages">Português nativo · Inglês intermediário</p></div></div>
  </section>
}
