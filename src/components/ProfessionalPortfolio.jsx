import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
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

export function ProjectCover({ project, detail = false }) {
  const image = projectImages[project.id] || (project.id === 'minitti-crm' ? { src: '/projects/minitti-crm-redacted.webp', width: 1320, height: 486, alt: 'Central diária do Minitti CRM com dados operacionais ocultados' } : null)
  return <figure className={`project-figure project-figure-${project.id}${detail ? ' project-figure-detail' : ''}`}>
    <div className={`portfolio-cover cover-${project.id}${image?.portrait ? ' cover-portrait' : ''}`}>
      {image && <div className="image-frame"><img src={image.src} alt={image.alt} width={image.width} height={image.height} srcSet={image.small ? `${image.small} ${image.smallWidth}w, ${image.src} ${image.width}w` : undefined} sizes={image.small ? (detail ? '(max-width: 520px) 90vw, 1000px' : '(max-width: 520px) 88vw, (max-width: 850px) 44vw, 520px') : undefined} loading={detail ? 'eager' : 'lazy'} decoding="async" onError={event => { event.currentTarget.hidden = true; event.currentTarget.parentElement.classList.add('image-unavailable') }} /><span className="image-fallback" aria-hidden="true">{project.name}</span></div>}
      {!image && <span>{project.name}</span>}
    </div>
    {projectImages[project.id]?.caption && <figcaption className="project-image-caption">{projectImages[project.id].caption}</figcaption>}
    {project.id === 'minitti-crm' && <figcaption className="project-image-caption">Dados operacionais ocultados.</figcaption>}
  </figure>
}

export function ProjectLinks({ project }) {
  return <div className="detail-links">{project.links.map((link, index) => <a className={`button ${index === 0 ? 'button-primary' : 'button-outline'}`} key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}{!project.links.length && <p className="project-private">Projeto privado · acesso e código não disponibilizados.</p>}</div>
}

export function ProjectCard({ project, headingLevel = 'h3' }) {
  const Heading = headingLevel
  return <article className="portfolio-card">
    <a className="portfolio-card-cover" href={projectPath(project.id)} aria-label={`Conhecer ${project.name}`}><ProjectCover project={project} /></a>
    <div className="portfolio-card-body">
      <p className="project-kind">{project.kind} <span>· 2026</span></p>
      <Heading className="portfolio-card-title"><a href={projectPath(project.id)}>{project.name}</a></Heading>
      <p className="project-summary">{project.description}</p>
      <p className="project-stack">{project.tags.slice(0, 3).join(' · ')}</p>
      <div className="project-card-actions"><a className="project-detail-link" href={projectPath(project.id)}>Ver projeto <span aria-hidden="true">↗</span></a>{project.links.length > 0 && <a className="project-external" href={project.links[0].url} target="_blank" rel="noopener noreferrer" aria-label={`${project.links[0].label} — ${project.name}`}>{project.links[0].label} ↗</a>}</div>
    </div>
  </article>
}

export function ContactSection() {
  return <section className="home-contact" id="contato"><div className="container home-contact-inner"><div><p className="eyebrow">CONTATO</p><h2>Vamos conversar?</h2><p>Sobre uma oportunidade, colaboração ou um novo site.</p></div><div className="home-contact-actions"><a className="button button-primary" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Entrar em contato pelo WhatsApp">Entrar em contato ↗</a><a className="button button-outline" href="/servicos/">Conhecer meus serviços ↗</a></div></div></section>
}
