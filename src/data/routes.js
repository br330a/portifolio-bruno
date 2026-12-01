import { selectedProjects } from './portfolio.js'

export const navigation = [
  { id: 'home', path: '/', label: 'Início', title: 'Bruno Minitti | Portfólio', description: 'Estudante de Engenharia de Software na FIAP. Conheça meus projetos de software, trajetória e serviços web.' },
  { id: 'projects', path: '/projetos/', label: 'Projetos', title: 'Projetos | Bruno Minitti', description: 'Projetos acadêmicos, pessoais e comerciais de desenvolvimento de software e web.' },
  { id: 'about', path: '/sobre/', label: 'Sobre', title: 'Sobre | Bruno Minitti', description: 'Minha trajetória em Engenharia de Software, desenvolvimento web e robótica competitiva.' },
  { id: 'services', path: '/servicos/', label: 'Serviços', title: 'Serviços | Bruno Minitti', description: 'Criação de sites, landing pages e reformulação de sites. Conheça as demonstrações e solicite um orçamento.' },
]

export const projectPath = (id) => `/projetos/${id}/`
export const publicPages = [...navigation, ...selectedProjects.map(project => ({ id: 'project', path: projectPath(project.id), title: `${project.name} | Bruno Minitti`, description: project.description, project }))]

export function resolvePage(pathname) {
  const path = pathname.replace(/\/+$/, '') + '/'
  return publicPages.find(page => page.path === path) || { id: 'not-found' }
}

// Compatibilidade com links da antiga página única.
export function legacyDestination(pathname, hash) {
  if (pathname !== '/') return null
  const routes = { '#projetos': '/projetos/', '#carreira': '/sobre/#carreira', '#sobre': '/sobre/', '#servicos': '/servicos/', '#demonstracoes': '/servicos/#demonstracoes', '#orcamento': '/servicos/#orcamento', '#processo': '/servicos/#processo', '#duvidas': '/servicos/#duvidas', '#diferenciais': '/servicos/' }
  return Object.hasOwn(routes, hash) ? routes[hash] : null
}
