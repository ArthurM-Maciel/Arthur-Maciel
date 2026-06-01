import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  icon: string
  title: string
  description: string
  tags: string[]
  github: string
  demo: string
}

const projects: Project[] = [
  {
    icon: '🛒',
    title: 'E-commerce Full Stack',
    description:
      'Plataforma de e-commerce completa com painel administrativo, autenticação JWT, carrinho de compras e integração com gateway de pagamento.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#',
    demo: '#',
  },
  {
    icon: '📊',
    title: 'Dashboard Analytics',
    description:
      'Dashboard interativo com gráficos em tempo real, filtros avançados e relatórios exportáveis. Dados consumidos via API REST com caching otimizado.',
    tags: ['React', 'TypeScript', 'Express', 'MySQL', 'Chart.js'],
    github: '#',
    demo: '#',
  },
  {
    icon: '💬',
    title: 'Chat em Tempo Real',
    description:
      'Aplicação de mensagens instantâneas com salas, notificações push, upload de mídia e status de leitura usando WebSockets.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🤖',
    title: 'API de IA Generativa',
    description:
      'Integração com modelos de linguagem para geração de conteúdo, resumo de textos e chatbot inteligente com histórico de contexto.',
    tags: ['Node.js', 'TypeScript', 'OpenAI', 'PostgreSQL', 'Docker'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🗺️',
    title: 'App de Gestão de Tarefas',
    description:
      'Aplicativo estilo Kanban com arrastar e soltar, etiquetas coloridas, prazos, notificações e sincronização em múltiplos dispositivos.',
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'Framer Motion'],
    github: '#',
    demo: '#',
  },
  {
    icon: '🔐',
    title: 'Sistema de Autenticação',
    description:
      'Microserviço de autenticação com OAuth 2.0, MFA, refresh tokens, rate limiting e auditoria de acessos em tempo real.',
    tags: ['Node.js', 'TypeScript', 'Redis', 'PostgreSQL', 'JWT'],
    github: '#',
    demo: '#',
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card card">
      <div className="project-card__header">
        <div className="project-card__icon" aria-hidden="true">
          {project.icon}
        </div>
        <div className="project-card__links">
          <a
            href={project.github}
            className="project-card__link"
            aria-label={`Código fonte de ${project.title}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub />
          </a>
          <a
            href={project.demo}
            className="project-card__link"
            aria-label={`Demo de ${project.title}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiExternalLink />
          </a>
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
      </div>

      <div className="project-card__footer">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })

      gsap.from(gridRef.current?.children ?? [], {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section projects" id="projects" ref={sectionRef}>
      <div
        className="glow-blob"
        style={{ width: 500, height: 500, background: 'var(--purple)', bottom: '10%', left: '-8%' }}
      />
      <div
        className="glow-blob"
        style={{ width: 300, height: 300, background: 'var(--cyan)', top: '5%', right: '5%', opacity: 0.08 }}
      />

      <div className="container">
        <div ref={headerRef} className="projects__header">
          <div>
            <p className="section-tag">Trabalhos</p>
            <h2 className="section-title">
              Projetos em <span>destaque</span>
            </h2>
            <p className="section-sub">
              Uma seleção de projetos que demonstram minhas habilidades em desenvolvimento
              full stack, desde arquitetura de sistemas até interfaces polidas.
            </p>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ flexShrink: 0 }}
          >
            <FiGithub />
            Ver todos no GitHub
          </a>
        </div>

        <div ref={gridRef} className="projects__grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
