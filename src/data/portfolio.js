export const profile = {
  name: 'Bruno Gonçalves Minitti',
  github: 'https://github.com/br330a',
  linkedin: 'https://www.linkedin.com/in/bruno-goncalves-minitti/',
  email: 'brunogoncalvesminitti@gmail.com',
  whatsappNumber: '5511995038969',
  resume: '/curriculo/bruno-minitti.pdf',
}

// Projetos selecionados para recrutadores e clientes. Não divulgar dados privados.
export const selectedProjects = [
  {
    id: 'advanced-pilates', kind: 'Cliente real', number: '01', name: 'Advanced Studio Pilates',
    description: 'Website institucional de um estúdio de Pilates e Fisioterapia em São Paulo, publicado em domínio próprio.',
    contribution: 'Levantamento de requisitos, interface responsiva, SEO, validação com a cliente e configuração de domínio, DNS e hospedagem.',
    evidence: 'Lighthouse: 94 em desempenho e 100 em acessibilidade, boas práticas e SEO (avaliação anterior).',
    tags: ['React', 'CSS', 'Cloudflare', 'SEO'],
    links: [{ label: 'Visitar site', url: 'https://pilatesadvanced.com.br/' }, { label: 'Código', url: 'https://github.com/br330a/advanced-pilates' }],
  },
  {
    id: 'amparo', kind: 'Projeto acadêmico · FIAP', number: '02', name: 'Amparo',
    description: 'Protótipo de monitoramento corporal e detecção experimental de possíveis quedas com visão computacional.',
    contribution: 'Front-end, integração do MediaPipe, regras de classificação de posturas, histórico e testes de cenários.',
    evidence: 'Monitoramento com 33 pontos corporais; não é dispositivo médico nem aciona emergência real.',
    tags: ['React', 'MediaPipe', 'Supabase', 'Testes'],
    links: [{ label: 'Experimentar', url: 'https://amparo-bay.vercel.app/' }, { label: 'Código', url: 'https://github.com/br330a/amparo' }],
  },
  {
    id: 'minitti-crm', kind: 'Projeto pessoal · Privado', number: '03', name: 'Minitti CRM',
    description: 'Sistema de gestão comercial para prospecção, negociações, propostas, projetos e controle financeiro.',
    contribution: 'Requisitos, regras de negócio, UI/UX, testes, persistência, autenticação e publicação. Importação de comandos JSON com revisão humana.',
    evidence: 'Aplicação de uso privado; dados comerciais e código não são disponibilizados publicamente.',
    tags: ['React', 'TypeScript', 'Supabase', 'Cloudflare'],
    links: [],
  },
  {
    id: 'studylens', kind: 'Projeto acadêmico · FIAP × JOVI', number: '04', name: 'StudyLens',
    description: 'Protótipo educacional que transforma imagens de materiais de estudo em resumos, flashcards, questões e áudio por IA.',
    contribution: 'Desenvolvimento colaborativo do protótipo, com foco na experiência de estudo e na interface web.',
    evidence: 'Uma das 22 equipes selecionadas entre aproximadamente 600 no Challenge FIAP.',
    tags: ['React', 'Gemini', 'APIs REST', 'UI/UX'],
    links: [{ label: 'Experimentar', url: 'https://study-lens-liard.vercel.app/' }, { label: 'Código', url: 'https://github.com/br330a/StudyLens' }],
  },
  {
    id: 'isite', kind: 'Projeto pessoal', number: '05', name: 'ISITE Finanças',
    description: 'Aplicação web de controle financeiro pessoal, com receitas, despesas, histórico, gráficos e metas.',
    contribution: 'Planejamento de funcionalidades, regras financeiras, organização das interfaces e validação.',
    tags: ['JavaScript', 'HTML', 'CSS', 'PostgreSQL'],
    links: [{ label: 'Código', url: 'https://github.com/br330a/ISITE-FINAN-AS' }],
  },
  {
    id: 'ritmo', kind: 'Projeto pessoal', number: '06', name: 'RITMO',
    description: 'Organizador de tarefas com planejamento diário e semanal, recorrência e calendário.',
    contribution: 'Definição das funcionalidades, experiência do usuário e integração de uma aplicação web com API e banco de dados.',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'APIs REST'],
    links: [{ label: 'Código', url: 'https://github.com/br330a/RITMO' }],
  },
]

export const skillGroups = [
  { title: 'Fundamentos e qualidade', skills: ['Lógica de programação', 'Algoritmos', 'Git e GitHub', 'Testes automatizados'] },
  { title: 'Desenvolvimento web', skills: ['HTML e CSS', 'JavaScript', 'TypeScript', 'React', 'UI/UX'] },
  { title: 'Dados e programação', skills: ['Java', 'Python', 'SQL', 'PostgreSQL', 'Supabase', 'APIs REST'] },
  { title: 'Infraestrutura', skills: ['Cloudflare', 'Deploy', 'Hospedagem', 'Domínios e DNS'] },
]
