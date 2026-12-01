import { profile, selectedProjects } from '../data/portfolio.js'
import { ProjectCard, ContactSection } from '../components/ProfessionalPortfolio.jsx'

export function HomePage() {
  return <>
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="hero-content">
          <p className="eyebrow">ENGENHARIA DE SOFTWARE / FIAP</p>
          <h1>Olá, sou o<br /><em>Bruno.</em></h1>
          <p className="hero-description">Da robótica ao desenvolvimento de software. Crio aplicações e sites com atenção à qualidade, aos detalhes e a quem vai usar.</p>
          <p className="home-availability"><span className="status-dot" /> Disponível para estágio em tecnologia</p>
          <div className="hero-buttons">
            <a className="button button-primary" href="/projetos/">Explorar projetos <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href={profile.resume} target="_blank" rel="noopener noreferrer">Currículo (PDF) <span aria-hidden="true">↗</span></a>
          </div>
          <a className="hero-services-link" href="/servicos/#demonstracoes">Precisa de um site para seu negócio? <span>Veja meu trabalho <span aria-hidden="true">↗</span></span></a>
        </div>
        <div className="home-portrait">
          <img src="/about/bruno-profile.jpg" alt="Retrato de Bruno Minitti" width="320" height="320" fetchPriority="high" decoding="async" />
          <p>Jundiaí, SP · Brasil</p>
        </div>
      </div>
    </section>
    <section className="section home-projects" aria-labelledby="home-projects-title">
      <div className="container">
        <div className="section-header">
          <div><p className="eyebrow">DA IDEIA À APLICAÇÃO</p><h2 id="home-projects-title">Projetos selecionados</h2><p className="section-description">Um cliente real, um desafio acadêmico e uma ferramenta que uso no dia a dia.</p></div>
          <a className="inline-link" href="/projetos/">Ver todos os projetos <span aria-hidden="true">↗</span></a>
        </div>
        <div className="portfolio-card-grid home-card-grid">{selectedProjects.slice(0, 3).map(project => <ProjectCard key={project.id} project={project} />)}</div>
      </div>
    </section>
    <section className="section home-approach" aria-labelledby="approach-title">
      <div className="container approach-grid">
        <div><p className="eyebrow">COMO EU TRABALHO</p><h2 id="approach-title">Entender, construir<br />e testar.</h2><a className="inline-link" href="/sobre/">Conheça minha trajetória <span aria-hidden="true">↗</span></a></div>
        <div className="approach-items">
          <article><span aria-hidden="true">01</span><div><h3>Começar pelo problema</h3><p>Entender a necessidade e organizar o que a solução precisa fazer.</p></div></article>
          <article><span aria-hidden="true">02</span><div><h3>Pensar em quem usa</h3><p>Construir interfaces claras, responsivas e fáceis de navegar.</p></div></article>
          <article><span aria-hidden="true">03</span><div><h3>Validar antes de entregar</h3><p>Revisar os fluxos, testar regras e cuidar dos detalhes da publicação.</p></div></article>
        </div>
      </div>
    </section>
    <ContactSection />
  </>
}
