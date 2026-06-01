import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Marquee from 'react-fast-marquee'
import { FaJava, FaDocker } from 'react-icons/fa'
import { SiGo, SiFlutter, SiKubernetes, SiSpring } from 'react-icons/si'

gsap.registerPlugin(ScrollTrigger)

interface Skill {
  name: string
  img?: string
  icon?: ReactNode
  color?: string
}

const skills: Skill[] = [
  { name: 'Java',       icon: <FaJava />,        color: '#f89820' },
  { name: 'Go',         icon: <SiGo />,           color: '#00ACD7' },
  { name: 'TypeScript', img: '/images/typescript.webp' },
  { name: 'React',      img: '/images/react.webp' },
  { name: 'Flutter',    icon: <SiFlutter />,      color: '#54C5F8' },
  { name: 'Next.js',    img: '/images/next.webp' },
  { name: 'Node.js',    img: '/images/node.webp' },
  { name: 'Spring',     icon: <SiSpring />,       color: '#6DB33F' },
  { name: 'Kubernetes', icon: <SiKubernetes />,   color: '#326CE5' },
  { name: 'Docker',     icon: <FaDocker />,       color: '#2496ED' },
  { name: 'MongoDB',    img: '/images/mongo.webp' },
  { name: 'MySQL',      img: '/images/mysql.webp' },
]

const stats = [
  { number: 'Java', label: 'Linguagem de Formação' },
  { number: 'Go', label: 'Linguagem de Formação' },
  { number: 'K8s', label: 'Cloud & Infra' },
]

const badges = [
  { icon: '☁️', text: 'Cloud & Kubernetes' },
  { icon: '📱', text: 'Flutter / Mobile' },
  { icon: '🔐', text: 'Segurança & Infra' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      gsap.from(rightRef.current, {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      gsap.from(statsRef.current?.children ?? [], {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="glow-blob" style={{ width: 500, height: 500, background: 'var(--purple)', top: '20%', right: '-10%' }} />

      <div className="container">
        <div className="about__grid">
          <div ref={leftRef}>
            <p className="section-tag">Sobre mim</p>
            <h2 className="section-title">
              Olá, sou o <span>Arthur</span>
            </h2>

            <p className="about__bio">
              Desenvolvedor em constante aprendizado — minha formação foi construída sobre
              <strong> Java e Go</strong>, mas hoje me aventuro pelo ecossistema web com
              <strong> TypeScript e React</strong>, sempre buscando escrever código mais limpo
              e resolver problemas reais.
            </p>
            <p className="about__bio">
              Tenho experiência web com uma <strong>plataforma de gestão para a alta administração
              da Polícia Civil</strong>, e no mobile desenvolvi um <strong>app de delivery agrícola
              com Flutter</strong>. Também atuo em <strong>infraestrutura e segurança da informação</strong>,
              áreas que me dão uma visão completa do ciclo de vida de um sistema.
            </p>
            <p className="about__bio">
              Atualmente estou me aprofundando em <strong>soluções cloud</strong>, trabalhando com
              <strong> Kubernetes</strong> e explorando arquiteturas modernas e escaláveis. Acredito
              que tecnologia de qualidade começa com curiosidade e termina com responsabilidade.
            </p>

            <div ref={statsRef} className="about__stats">
              {stats.map((s) => (
                <div className="about__stat" key={s.label}>
                  <span className="about__stat-number">{s.number}</span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={rightRef} className="about__visual">
            <div className="about__avatar-wrap">
              <div className="about__avatar-ring">
                <span className="about__avatar-initials">AM</span>
              </div>

              <div className="about__floating-badges">
                {badges.map((badge, i) => (
                  <div className={`about__badge about__badge--${i + 1}`} key={badge.text}>
                    <span>{badge.icon}</span>
                    {badge.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="skills-marquee">
        <p className="skills-marquee__label">Tech Stack</p>
        <Marquee gradient={false} speed={38} pauseOnHover>
          {[...skills, ...skills].map((skill, i) => (
            <div className="skill-item" key={`${skill.name}-${i}`}>
              {skill.img ? (
                <img src={skill.img} alt={skill.name} />
              ) : (
                <span
                  className="skill-item__icon"
                  style={{ color: skill.color, fontSize: '1.3rem', lineHeight: 1, display: 'flex' }}
                  aria-hidden="true"
                >
                  {skill.icon}
                </span>
              )}
              <span>{skill.name}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
