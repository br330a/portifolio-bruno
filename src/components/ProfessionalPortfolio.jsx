import { profile, selectedProjects, skillGroups } from '../data/portfolio'
import './ProfessionalPortfolio.css'

export function ProfileLinks({ resume = true }) {
  return (
    <div className="professional-links">
      {resume && <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button button-primary">Currículo (PDF) <span aria-hidden="true">↗</span></a>}
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="button button-outline">GitHub <span aria-hidden="true">↗</span></a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button button-outline">LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
  )
}

export function ProfessionalHero() {
  return (
    <aside className="professional-hero" aria-label="Apresentação profissional" data-reveal>
      <div className="professional-hero-top"><span>PERFIL PROFISSIONAL</span><span>JUNDIAÍ · SP</span></div>
      <div className="professional-identity">
        <img src="/about/bruno-profile.jpg" alt="Retrato de Bruno Minitti" width="112" height="112" decoding="async" />
        <div><p className="professional-identity-name">Bruno Minitti</p><p>Engenharia de Software · FIAP</p><span className="professional-availability"><span className="status-dot" /> Aberto a estágios</span></div>
      </div>
      <div className="professional-facts">
        <div><strong>2029</strong><span>Conclusão prevista</span></div>
        <div><strong>Desde 2019</strong><span>Robótica competitiva</span></div>
        <div><strong>Inspire Award</strong><span>Mentoria · EUA, 2026</span></div>
      </div>
      <p className="professional-hero-note">Desenvolvimento web, testes, experiência do usuário e publicação de aplicações.</p>
      <ProfileLinks />
    </aside>
  )
}

export function SelectedProjects() {
  return (
    <section className="section projects-section professional-section" id="projetos" aria-labelledby="selected-projects-heading">
      <div className="container">
        <div className="section-header" data-reveal>
          <div><p className="eyebrow">01 / PORTFÓLIO</p><h2 id="selected-projects-heading">Projetos com <em>propósito.</em></h2></div>
          <p>Trabalhos reais, projetos acadêmicos e sistemas pessoais. Conheça o problema, minhas contribuições e as tecnologias aplicadas.</p>
        </div>
        <div className="professional-project-grid">
          {selectedProjects.map((project) => (
            <article className="professional-project" key={project.id} data-reveal>
              <div className="professional-project-top"><span>{project.kind}</span><span>{project.number}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="professional-contribution"><span>MINHA CONTRIBUIÇÃO</span><p>{project.contribution}</p></div>
              {project.evidence && <p className="professional-evidence">{project.evidence}</p>}
              <ul className="professional-tags" aria-label="Tecnologias">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <div className="professional-project-links">
                {project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} — ${project.name}`}>{link.label}<span aria-hidden="true"> ↗</span></a>)}
                {!project.links.length && <span>Uso privado · sem acesso público aos dados</span>}
              </div>
            </article>
          ))}
        </div>
        <p className="projects-disclaimer">As demonstrações acadêmicas podem depender de serviços externos. Os resultados do Lighthouse variam conforme o ambiente de teste.</p>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-link">Explorar outros repositórios no GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}

export function CareerSection() {
  return (
    <section className="section career-section" id="carreira" aria-labelledby="career-heading">
      <div className="container">
        <div className="section-header" data-reveal><div><p className="eyebrow">02 / TRAJETÓRIA</p><h2 id="career-heading">Aprender, construir <em>e evoluir.</em></h2></div><p>Estudante em formação, com experiência prática em projetos web, robótica competitiva e mentoria.</p></div>
        <div className="career-grid">
          <div className="career-timeline" data-reveal>
            <article><span>2026 — 2029 (previsão)</span><h3>Engenharia de Software · FIAP</h3><p>Bacharelado em andamento. Projetos acadêmicos de desenvolvimento, inteligência artificial, requisitos e qualidade de software.</p></article>
            <article><span>2025 — atual</span><h3>Mentor voluntário · Alta Voltagem FTC</h3><p>Ensino de fundamentos de programação, pensamento computacional e apoio técnico e estratégico. A equipe conquistou o Inspire Award no Run for the Robots Premier Event, Kentucky, EUA, em 2026.</p><a className="inline-link" href="https://ftc-events.firstinspires.org/2025/team/25706" target="_blank" rel="noopener noreferrer">Registro oficial da FIRST ↗</a></article>
            <article><span>2019 — 2025</span><h3>Programador · Robótica competitiva</h3><p>BIOS, Elétron e Alta Voltagem (TBR, FLL e FTC). Java, sistemas autônomos, sensores, PID, odometria, Road Runner e testes. Participação na criação da equipe FTC #25706.</p></article>
          </div>
          <div className="career-skills" data-reveal>
            <h3>Conhecimentos técnicos</h3><p>Tecnologias e fundamentos utilizados em projetos, com diferentes níveis de autonomia.</p>
            {skillGroups.map((group) => <div className="career-skill-group" key={group.title}><h4>{group.title}</h4><ul className="professional-tags">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>)}
            <div className="career-languages"><strong>Idiomas</strong><p>Português nativo · Inglês intermediário</p><strong>Formação complementar</strong><p>Git e GitHub — Alura (2026)</p></div>
          </div>
        </div>
        <div className="career-contact" data-reveal><div><p className="eyebrow">OPORTUNIDADES</p><h3>Busco minha primeira oportunidade de estágio em tecnologia.</h3><p>Desenvolvimento de software, qualidade de software e áreas correlatas. Entre em contato para conversar sobre uma oportunidade.</p></div><div><ProfileLinks /><a className="career-email" href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
      </div>
    </section>
  )
}
