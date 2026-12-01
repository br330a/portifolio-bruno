import { useEffect, useRef, useState } from 'react'
import BriefingWizard from '../components/BriefingWizard.jsx'
import { contact } from '../data/contact.js'

const projects = [
  {
    id: 'forma',
    number: '01',
    name: 'FORMA.',
    category: 'Barbearia',
    type: 'Projeto demonstrativo',
    image: '/projects/forma-preview.webp',
    url: 'https://barbearia-demo.brunogoncalvesminitti.workers.dev/',
    description:
      'Uma proposta de presença digital com identidade marcante, pensada para apresentar uma barbearia com clareza e personalidade.',
    highlights: ['Identidade visual', 'Experiência responsiva', 'Apresentação de serviços'],
  },
  {
    id: 'brasa',
    number: '02',
    name: 'BRASA.',
    category: 'Hamburgueria',
    type: 'Projeto demonstrativo',
    image: '/projects/brasa-preview.webp',
    url: 'https://brasa-demo.brunogoncalvesminitti.workers.dev/',
    description:
      'Um conceito para o segmento gastronômico que une apresentação de produtos, comunicação visual e uma experiência digital envolvente.',
    highlights: ['Direção visual', 'Destaque para produtos', 'Navegação mobile'],
  },
  {
    id: 'mimo',
    number: '03',
    name: 'MIMO.',
    category: 'Pet Care & Shop',
    type: 'Projeto demonstrativo',
    image: '/projects/mimo-preview.webp',
    url: 'https://mimo-pet-demo.brunogoncalvesminitti.workers.dev/',
    description:
      'Um espaço digital para cuidar e comprar: serviços pet, escolha de horários e uma loja interativa em uma experiência acolhedora e moderna.',
    highlights: ['Agendamento demonstrativo', 'Loja e carrinho interativos', 'Experiência responsiva'],
  },
]

const services = [
  {
    number: '01',
    siteType: 'institucional',
    title: 'Sites institucionais',
    description: 'Seu negócio apresentado com clareza, personalidade e caminhos simples para o contato.',
    icon: '◇',
    includes: ['Páginas de apresentação', 'Serviços e diferenciais', 'Contato e localização'],
  },
  {
    number: '02',
    siteType: 'landing',
    title: 'Landing pages',
    description: 'Uma página com mensagem direta, estrutura estratégica e uma ação principal bem definida.',
    icon: '↗',
    includes: ['Foco em uma oferta', 'Conteúdo objetivo', 'Chamada para ação'],
  },
  {
    number: '03',
    siteType: 'reformulacao',
    title: 'Reformulação de sites',
    description: 'Uma nova experiência para organizar, modernizar e facilitar o uso de um site existente.',
    icon: '✳',
    includes: ['Análise da estrutura', 'Revisão visual', 'Melhoria da experiência mobile'],
  },
]

const steps = [
  ['01', 'Conversar', 'Você conta sobre o negócio, o público e o objetivo do site.'],
  ['02', 'Definir o escopo', 'Alinhamos entregáveis, investimento, prazo e revisões em uma proposta.'],
  ['03', 'Desenvolver', 'Transformo a proposta em um site funcional, responsivo e com identidade.'],
  ['04', 'Revisar', 'Você avalia a versão apresentada e fazemos os ajustes combinados.'],
  ['05', 'Publicar', 'Validamos os detalhes e organizamos o site para entrar no ar.'],
]

const faq = [
  { question: 'Quanto custa criar um site?', answer: 'Depende das páginas, funcionalidades, conteúdo e complexidade do projeto. Primeiro entendo sua necessidade e, depois, apresento uma proposta com o escopo e o investimento definidos.' },
  { question: 'Quanto tempo leva para ficar pronto?', answer: 'O prazo varia conforme o tamanho do projeto e a disponibilidade de materiais e aprovações. Definimos uma previsão na proposta antes de começar.' },
  { question: 'O site vai funcionar no celular?', answer: 'Sim. A experiência responsiva faz parte do meu processo de desenvolvimento. Testamos a navegação em diferentes tamanhos de tela.' },
  { question: 'Preciso ter domínio e hospedagem?', answer: 'Não precisa ter tudo configurado antes de conversarmos. Podemos definir juntos a melhor forma de publicar. O domínio deve ficar sob sua titularidade; custos recorrentes são esclarecidos na proposta.' },
  { question: 'Posso pedir alterações depois?', answer: 'As rodadas de revisão são combinadas no escopo inicial. Melhorias, conteúdo novo e manutenção depois da entrega podem ser orçados separadamente, quando necessário.' },
  { question: 'Você também faz lojas e agendamentos?', answer: 'Podemos avaliar catálogos, experiências de agendamento e integrações conforme a necessidade. As três demonstrações comerciais não representam plataformas reais de pagamento ou reserva.' },
]

function ProjectCard({ project, onPreview }) {
  return (
    <article
      className={`case-card case-${project.id}`}

    >
      <div className="case-preview">
        <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir o site de demonstração ${project.name}`} className="case-preview-link">
          <img src={project.image} alt={`Captura da página do projeto ${project.name}`} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          <span className="case-preview-fallback" aria-hidden="true">{project.name}</span>

        </a>

      </div>

      <div className="case-content">
        <div className="case-topline">
          <span>{project.number} / {project.category}</span>
          <span className="case-chip">Conceitual</span>
        </div>
        <h3>{project.name}</h3>
        <p className="case-description">{project.description}</p>
        <div className="case-highlights" aria-label="Características do projeto">
          {project.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
        </div>
        <div className="case-actions">
          <button
            type="button"
            className="case-preview-button"
            onClick={() => onPreview(project)}
            aria-label={`Visualizar ${project.name} em desktop e celular`}
          >
            Prévia interativa <span aria-hidden="true">↗</span>
          </button>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="case-link">
            Abrir site <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function LiveProjectFrame({ project, device }) {
  const stageRef = useRef(null)
  const [size, setSize] = useState({ width: 900, height: 570 })

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const measure = () => {
      const bounds = stage.getBoundingClientRect()
      setSize({ width: bounds.width, height: bounds.height })
    }

    const initialFrame = window.requestAnimationFrame(measure)
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => {
        window.cancelAnimationFrame(initialFrame)
        window.removeEventListener('resize', measure)
      }
    }

    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => {
      window.cancelAnimationFrame(initialFrame)
      observer.disconnect()
    }
  }, [])

  // Larguras reais de viewport: o browser interno adapta o layout do projeto.
  const baseWidth = device === 'mobile' ? 390 : 1200
  const baseHeight = device === 'mobile' ? 800 : 730
  const scale = Math.min(
    1,
    Math.max(0.06, (size.width - 16) / baseWidth),
    Math.max(0.06, (size.height - 16) / baseHeight),
  )

  return (
    <div className="preview-stage" ref={stageRef}>
      <div
        className={`preview-device preview-device-${device}`}
        style={{ width: baseWidth * scale, height: baseHeight * scale }}
      >
        <div
          className="preview-device-canvas"
          style={{ width: baseWidth, height: baseHeight, transform: `scale(${scale})` }}
        >
          <div className="preview-device-toolbar" aria-hidden="true">
            <span className="preview-device-dots"><i /><i /><i /></span>
            <span className="preview-device-address">{project.name} · demonstração</span>
          </div>
          <iframe
            key={`${project.id}-${device}`}
            className="preview-site-frame"
            tabIndex={-1}
            src={project.url}
            title={`Prévia ao vivo do ${project.name} na versão ${device === 'mobile' ? 'celular' : 'desktop'}`}
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ height: baseHeight - 38 }}
          />
        </div>
      </div>
    </div>
  )
}

export function ProjectPreviewDialog({ project, device, onDeviceChange, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      if (event.key !== 'Tab') return

      const focusables = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables?.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const keepFocusInside = (event) => {
      if (!dialogRef.current?.contains(event.target)) closeButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', keepFocusInside)
    return () => {
      document.removeEventListener('focusin', keepFocusInside)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="preview-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        ref={dialogRef}
        className="preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-dialog-title"
        aria-describedby="preview-dialog-description"
      >
        <div className="preview-dialog-header">
          <div>
            <span className="preview-dialog-kicker">DEMONSTRAÇÃO INTERATIVA</span>
            <h3 id="preview-dialog-title">{project.name} <span>/ {project.category}</span></h3>
          </div>
          <button ref={closeButtonRef} type="button" className="preview-close" onClick={onClose} aria-label="Fechar prévia">×</button>
        </div>
        <div className="preview-dialog-controls">
          <p id="preview-dialog-description">Explore o próprio site em diferentes tamanhos de tela.</p>
          <div className="preview-device-selector" role="group" aria-label="Escolher visualização">
            <button type="button" aria-pressed={device === 'desktop'} className={device === 'desktop' ? 'is-selected' : ''} onClick={() => onDeviceChange('desktop')}>
              <span aria-hidden="true">▣</span> Desktop
            </button>
            <button type="button" aria-pressed={device === 'mobile'} className={device === 'mobile' ? 'is-selected' : ''} onClick={() => onDeviceChange('mobile')}>
              <span aria-hidden="true">▯</span> Celular
            </button>
          </div>
        </div>
        <LiveProjectFrame project={project} device={device} />
        <div className="preview-dialog-footer">
          <span>Se o navegador bloquear a incorporação, abra a demonstração em outra aba.</span>
          <a href={project.url} target="_blank" rel="noopener noreferrer">Abrir site completo ↗</a>
        </div>
      </section>
    </div>
  )
}


export function ServicesPage({ openPreview }) {
  const [siteType, setSiteType] = useState('institucional')
  return <>
        <nav className="services-jump-nav container" aria-label="Nesta página"><span>Nesta página</span><a href="#servicos">Serviços</a><a href="#demonstracoes">Demonstrações</a><a href="#processo">Processo</a><a href="#orcamento">Orçamento</a><a href="#duvidas">Dúvidas</a></nav>
        <section className="section services-section" id="servicos">
          <div className="container">
            <div className="section-header" >
              <div><p className="eyebrow">DESENVOLVIMENTO WEB</p><h1>Seu negócio, na web.</h1><p>Sites responsivos e funcionais, com identidade própria e um caminho simples para o contato.</p><div className="service-hero-actions"><a className="button button-primary" href="#orcamento">Solicitar orçamento <span aria-hidden="true">↗</span></a><a className="button button-outline" href="#demonstracoes">Explorar demonstrações <span aria-hidden="true">↓</span></a></div></div>
            </div>
            <div className="services-grid">
              {services.map((service) => <article className="service-card" key={service.number} >
                <div className="service-top"><span>{service.number} / SERVIÇO</span><span className="service-symbol" aria-hidden="true">{service.icon}</span></div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>


                <ul className="service-includes">{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className="service-link" href="#orcamento" onClick={() => setSiteType(service.siteType)}>Conversar sobre este serviço <span aria-hidden="true">↗</span></a>
              </article>)}
            </div>

          </div>
        </section>

        <section className="section projects-section" id="demonstracoes">
          <div className="container">
            <div className="section-header" >
              <div><p className="eyebrow">DEMONSTRAÇÕES COMERCIAIS</p><h2>Ideias para <em>o seu negócio.</em></h2></div>
              <p>Explore três conceitos funcionais de sites comerciais, com prévias interativas em desktop e celular.</p>
            </div>
            <a className="client-project" href="/projetos/advanced-pilates/"><img src="/projects/advanced-pilates.jpg" alt="Página inicial do Advanced Studio Pilates" loading="lazy" width="480" height="227"/><div><p className="eyebrow">CLIENTE REAL</p><h3>Advanced Studio Pilates</h3><p>Website institucional publicado em domínio próprio.</p><span className="inline-link">Conhecer projeto ↗</span></div></a>
            <div className="projects-stack">{projects.map((project) => <ProjectCard key={project.id} project={project} onPreview={openPreview} />)}</div>
            <p className="projects-disclaimer">FORMA., BRASA. e MIMO. são projetos conceituais de demonstração, não trabalhos contratados por estabelecimentos reais.</p>
          </div>
        </section>

        <section className="section process-section" id="processo">
          <div className="container">
            <div className="section-header" >
              <div><p className="eyebrow">DO PRIMEIRO CONTATO À ENTREGA</p><h2>Sem complicar <em>o processo.</em></h2></div>
              <p>Você sabe o que está sendo desenvolvido, o que foi combinado e como vamos chegar à publicação.</p>
            </div>
            <div className="process-grid">{steps.map(([number, title, description]) => <div className="process-step" key={number} ><span>{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div>
            <p className="process-disclaimer">O escopo final, as revisões, os custos recorrentes e o suporte pós-publicação ficam registrados na proposta de cada projeto.</p>
          </div>
        </section>

        <BriefingWizard whatsappNumber={contact.whatsappNumber} siteType={siteType} onSiteTypeChange={setSiteType} />

        <section className="section faq-section" id="duvidas">
          <div className="container faq-grid">
            <div className="faq-intro" ><p className="eyebrow">DÚVIDAS FREQUENTES</p><h2>Antes de começar, <em>vale saber.</em></h2><p>Respostas diretas para quem está pensando em investir no próprio site.</p><a href="#orcamento" className="inline-link">Ainda tem dúvidas? Vamos conversar <span aria-hidden="true">↗</span></a></div>
            <div className="faq-items" >
              {faq.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
            </div>
          </div>
        </section>

        </>
}
