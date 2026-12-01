import { selectedProjects } from '../data/portfolio.js'
import { projectPath } from '../data/routes.js'
import { ProjectCover, ProjectLinks } from '../components/ProfessionalPortfolio.jsx'

const projectContext = {
  'advanced-pilates': { problem: 'O estúdio precisava de uma presença digital própria para apresentar serviços e facilitar o contato.', solution: 'Site institucional responsivo, com conteúdo validado com a cliente, localização e contato via WhatsApp.' },
  amparo: { problem: 'Uma pessoa sozinha pode sofrer uma queda e não conseguir pedir ajuda.', solution: 'Protótipo que analisa posturas e movimentos, solicita confirmação e registra ocorrências para revisão.' },
  'minitti-crm': { problem: 'Acompanhar prospecções, negociações e entregas em ferramentas separadas dificulta a organização.', solution: 'Uma central de trabalho com gestão comercial, financeiro e importação de operações JSON revisadas pelo usuário.' },
  studylens: { problem: 'Registros de aulas e materiais fotografados nem sempre se transformam em recursos úteis para revisão.', solution: 'Protótipo que interpreta imagens com IA e organiza resumos, flashcards, questões e áudio em uma biblioteca.' },
  isite: { problem: 'Organizar movimentações e metas financeiras em um único lugar.', solution: 'Aplicação com indicadores, histórico filtrável, gráficos e planejamento de metas.' },
  ritmo: { problem: 'Planejar tarefas recorrentes e compromissos sem perder a visão da semana.', solution: 'Organizador com calendário, tarefas, categorias e acompanhamento da rotina.' },
}

export function ProjectPage({ project }) {
  const context = projectContext[project.id]
  const index = selectedProjects.findIndex(item => item.id === project.id)
  const previous = selectedProjects[index - 1]
  const next = selectedProjects[index + 1]
  return <article className="container page-intro project-detail-page"><a className="detail-back" href="/projetos/">← Todos os projetos</a><div className="detail-heading"><div><p className="eyebrow">{project.kind} / 2026</p><h1>{project.name}</h1><p className="page-lead">{project.description}</p><ProjectLinks project={project}/></div><aside className="detail-stack"><h2>Tecnologias</h2><ul className="professional-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></aside></div><div className="detail-cover"><ProjectCover project={project} detail/></div><div className="project-detail-grid"><section><h2>O problema</h2><p>{context.problem}</p></section><section><h2>A solução</h2><p>{context.solution}</p></section><section><h2>Minha contribuição</h2><p>{project.contribution}</p></section>{project.evidence && <section><h2>Resultados e contexto</h2><p>{project.evidence}</p></section>}</div><nav className="project-pagination" aria-label="Navegar entre projetos">{previous ? <a href={projectPath(previous.id)}><span>← Anterior</span>{previous.name}</a> : <a href="/projetos/">← Todos os projetos</a>}{next ? <a href={projectPath(next.id)}><span>Próximo →</span>{next.name}</a> : <a href="/projetos/">Todos os projetos →</a>}</nav></article>
}
