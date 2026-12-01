# Portfólio — Bruno Minitti

Portfólio profissional e comercial de Bruno Minitti, estudante de Engenharia de Software na FIAP e desenvolvedor web independente. O site possui páginas independentes para a apresentação, projetos, trajetória profissional e serviços comerciais, incluindo as demonstrações **FORMA.**, **BRASA.** e **MIMO.**.

**Acesse:** https://portifolio-bruno.brunogoncalvesminitti.workers.dev/

## Apresentação profissional

- Projetos selecionados: Advanced Studio Pilates, Amparo, Minitti CRM, StudyLens, ISITE Finanças e RITMO.
- Home (`/`): apresentação, acesso direto às demonstrações comerciais, três projetos selecionados, forma de trabalho e contato.
- Projetos (`/projetos/`): filtros e páginas individuais em `/projetos/<id>/`.
- Sobre (`/sobre/`): trajetória, competências e currículo.
- Serviços (`/servicos/`): serviços, demonstrações, orçamento, processo e FAQ.
- Navegação persistente com e-mail, GitHub e LinkedIn em todas as páginas; tema claro/escuro.
- Currículo PDF em `public/curriculo/bruno-minitti.pdf`; substitua quando houver nova versão aprovada. O arquivo é público e contém contato profissional. O cabeçalho `X-Robots-Tag: noindex` solicita que buscadores não indexem o PDF, mas não impede acesso.
- O Minitti CRM permanece privado; a captura pública é recortada e tem os dados operacionais mascarados de forma irreversível. Não publique credenciais nem dados comerciais. As demais capas utilizam capturas fornecidas pelo autor, exceto o Amparo, identificado explicitamente como representação ilustrativa gerada por IA.
- `src/data/portfolio.js` centraliza os dados dos projetos selecionados, competências e links profissionais.
- As páginas em `src/pages/` compartilham os componentes em `src/components/ProfessionalPortfolio.jsx` e os tokens visuais em `src/index.css`.
- A página de serviços oferece atalhos para demonstrações, processo, orçamento e dúvidas.
- Ao selecionar um serviço, o briefing mantém o tipo escolhido. Há também contato direto pelo WhatsApp, sem preencher o formulário.
- As prévias abrem inicialmente no modo celular em telas de até 600 px. A navegação por teclado fecha o menu ao sair do cabeçalho e retorna o foco ao voltar etapas do briefing.
- O briefing, FAQ, serviços, prévias e WhatsApp permanecem disponíveis para potenciais clientes.
- SEO: HTML de entrada, título, descrição e canonical por rota; imagem social compartilhada, sitemap de todas as páginas públicas e conteúdo básico sem JavaScript. `scripts/build-seo.mjs` gera os diretórios estáticos e a página 404; `wrangler.jsonc` define o tratamento de URLs e erros. Links antigos por âncora continuam encaminhando para as páginas correspondentes.

## Experiência comercial

- Hero com proposta de valor e chamadas para orçamento e projetos.
- Serviços com entregáveis, caso real, demonstrações, processo em cinco etapas e FAQ comercial.
- Briefing em três etapas: tipo de site, funcionalidades e informações do negócio.
- O botão final **abre o WhatsApp com mensagem pré-preenchida**. Não há banco, backend, preços automáticos nem armazenamento das respostas.
- Projetos FORMA., BRASA. e MIMO. continuam claramente identificados como demonstrações.

Para validar as regras do briefing:

```bash
npm run test
```

## Tecnologias

- React 19 + Vite 8
- CSS separado, sem biblioteca de componentes
- Site estático, sem backend ou banco de dados
- Hospedagem atual: **Cloudflare Workers (Static Assets)**

## Começar

Requer Node.js compatível com a versão do Vite no `package.json`.

```bash
npm ci
npm run dev
```

Antes de publicar:

```bash
npm run test
npm run lint
npm run build
npm run preview
```

## Conteúdo e arquivos

- `src/App.jsx`: navegação compartilhada, tema, rodapé e estado da prévia comercial
- `src/data/routes.js`: catálogo de rotas utilizado pela aplicação e pelo build
- `src/pages/`: Home, Projects, ProjectDetails, About e Services
- `src/components/ProfessionalPortfolio.jsx`: cartões de projetos, imagens, links e contatos compartilhados
- `src/data/projectImages.js`: imagens e variantes responsivas
- `src/data/contact.js`: links de contato centralizados
- `src/components/BriefingWizard.jsx`: briefing comercial e sua navegação
- `src/components/BriefingWizard.css`: estilos responsivos do briefing
- `src/utils/briefing.js`: tipos, validação e mensagem para o WhatsApp
- `tests/briefing.test.js`: testes das regras sem dependências externas
- `src/App.css`: estrutura compartilhada, navegação, rodapé, serviços e prévias
- `src/index.css`: tokens de tema e base CSS
- `src/components/ProfessionalPortfolio.css`: páginas profissionais e composição dos projetos
- `public/projects/`: imagens dos projetos, com versões menores para RITMO e ISITE
- `public/about/bruno-profile.jpg`: retrato usado na seção Sobre
- `public/social-preview.png`: capa de compartilhamento 1200×630
- `public/favicon.svg`: identidade BM.
- `public/_headers`: regras declaradas para a hospedagem de recursos estáticos
- `public/theme-init.js`: aplica preferência de tema antes da inicialização do React

O WhatsApp está público no código, pois o número será o contato comercial. Para alterá-lo, edite `profile.whatsappNumber` em `src/data/portfolio.js`.

O portfólio diferencia **projetos demonstrativos**, acadêmicos, pessoais e trabalhos para clientes reais. Não utilize depoimentos ou resultados não verificados.

## Publicação no Cloudflare Workers

O portfólio já está publicado em `https://portifolio-bruno.brunogoncalvesminitti.workers.dev/`.

Na raiz do projeto, após `npm run test` e `npm run lint`, execute:

```bash
SITE_URL="https://portifolio-bruno.brunogoncalvesminitti.workers.dev" npm run build && npx wrangler deploy --assets ./dist --name portifolio-bruno
```

Esse comando mantém o mesmo Worker e configura as URLs absolutas para Open Graph, canonical e `sitemap.xml`. A variável `SITE_URL` é pública e usada somente durante o build. A URL pública atual é o padrão de produção; canonical, Open Graph e sitemap devem usar a mesma origem. No final, verifique a página, o formulário de briefing, `/sitemap.xml` e `/social-preview.png`.

### Segurança e serviços externos

O arquivo `_headers` declara políticas para recursos estáticos; confirme sua aplicação efetiva no Cloudflare Workers. A política CSP inclui fontes do Google e os três endereços das demonstrações. Atualize `frame-src` se os endereços dos projetos mudarem.

Alguns serviços podem bloquear `iframe` por políticas próprias (`frame-ancestors` ou `X-Frame-Options`). O botão **Abrir site completo** continua disponível independentemente da prévia incorporada.

### Manutenção

- Mudanças de texto e de projetos comerciais: `src/pages/Services.jsx`. Projetos profissionais e links: `src/data/portfolio.js`.
- Capturas e foto: `public/`.
- Teste sempre em smartphone e desktop após alterações.
- Não comite `.env` ou credenciais. A variável `SITE_URL` é pública, mas os demais segredos devem ficar no painel de hospedagem.
