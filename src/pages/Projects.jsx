import { useState } from 'react'
import { selectedProjects } from '../data/portfolio.js'
import { ProjectCard } from '../components/ProfessionalPortfolio.jsx'

const filters = ['Todos', 'Acadêmicos', 'Pessoais', 'Comerciais']
function category(project) {
  if (project.kind.includes('acadêmico')) return 'Acadêmicos'
  if (project.kind.includes('pessoal')) return 'Pessoais'
  return 'Comerciais'
}
export function ProjectsPage() {
  const [filter, setFilter] = useState('Todos')
  const visible = selectedProjects.filter(project => filter === 'Todos' || category(project) === filter)
  return <section className="container page-intro project-page"><p className="eyebrow">TRABALHOS / 2026</p><h1>Projetos</h1><p className="page-lead">Aplicações pessoais, projetos acadêmicos e trabalhos para clientes. Explore o contexto, a solução e minhas contribuições.</p><div className="filter-bar"><div className="project-filters" role="group" aria-label="Filtrar projetos">{filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><p className="project-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'projeto' : 'projetos'}</p></div><div className="portfolio-card-grid projects-catalog">{visible.map(project => <ProjectCard key={project.id} project={project} headingLevel="h2"/>)}</div><p className="project-more">Busca um site para seu negócio? <a className="inline-link" href="/servicos/#demonstracoes">Veja as demonstrações comerciais ↗</a></p></section>
}
