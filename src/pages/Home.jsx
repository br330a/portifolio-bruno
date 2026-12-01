import { profile, selectedProjects } from '../data/portfolio.js'
import { ProjectCard, ContactSection } from '../components/ProfessionalPortfolio.jsx'

export function HomePage() {
  return <>
    <section className="home-hero"><div className="container home-hero-grid">
      <div className="hero-content"><p className="eyebrow">ENGENHARIA DE SOFTWARE / FIAP</p><h1>Olá, sou o<br/><em>Bruno.</em></h1><p className="hero-description">Da robótica ao desenvolvimento de software. Transformo ideias em aplicações funcionais, com atenção à qualidade e à experiência do usuário.</p><p className="home-availability"><span className="status-dot"/> Disponível para estágio em tecnologia</p><div className="hero-buttons"><a className="button button-primary" href="/projetos/">Explorar projetos <span aria-hidden="true">↗</span></a><a className="button button-outline" href={profile.resume} target="_blank" rel="noopener noreferrer">Currículo (PDF) <span aria-hidden="true">↗</span></a></div></div>
      <div className="home-portrait"><img src="/about/bruno-profile.jpg" alt="Retrato de Bruno Minitti" width="320" height="320" fetchPriority="high" decoding="async"/><p>Jundiaí, SP · Brasil</p></div>
    </div></section>
    <section className="section home-projects" aria-labelledby="home-projects-title"><div className="container"><div className="section-header"><div><p className="eyebrow">TRABALHOS / 2026</p><h2 id="home-projects-title">Projetos selecionados</h2></div><a className="inline-link" href="/projetos/">Ver todos os projetos ↗</a></div><div className="portfolio-card-grid home-card-grid">{selectedProjects.slice(0, 3).map(project => <ProjectCard key={project.id} project={project}/>)}</div></div></section>
    <ContactSection />
  </>
}
