import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const ROLES = [
  'Software Engineer',
  'Web · Mobile · Cloud',
  'Java · Go · TypeScript',
  'Kubernetes & Infra',
  'Sempre aprendendo.',
]

export default function Hero() {
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const nameRef     = useRef<HTMLHeadingElement>(null)
  const roleRef     = useRef<HTMLParagraphElement>(null)
  const descRef     = useRef<HTMLParagraphElement>(null)
  const actionsRef  = useRef<HTMLDivElement>(null)
  const scrollRef   = useRef<HTMLDivElement>(null)

  const [displayedText, setDisplayedText] = useState('')
  const [roleIndex,     setRoleIndex]     = useState(0)
  const [isDeleting,    setIsDeleting]    = useState(false)

  useEffect(() => {
    const elements = [
      eyebrowRef.current,
      nameRef.current,
      roleRef.current,
      descRef.current,
      actionsRef.current,
    ].filter(Boolean)

    gsap.set(elements, { y: 30, opacity: 0 })

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.to(eyebrowRef.current,  { opacity: 1, y: 0, duration: 0.6 }, 0.3)
      .to(nameRef.current,     { opacity: 1, y: 0, duration: 0.8 }, 0.5)
      .to(roleRef.current,     { opacity: 1, y: 0, duration: 0.6 }, 0.8)
      .to(descRef.current,     { opacity: 1, y: 0, duration: 0.6 }, 1.0)
      .to(actionsRef.current,  { opacity: 1, y: 0, duration: 0.6 }, 1.2)
      .to(scrollRef.current,   { opacity: 1,        duration: 0.5 }, 1.6)

    return () => { tl.kill() }
  }, [])

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    const speed = isDeleting ? 40 : 70

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % ROLES.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  return (
    <section className="hero" id="hero">
      {/* CSS animated background — sem WebGL */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__bg-grid" />
        <div className="hero__bg-orb hero__bg-orb--1" />
        <div className="hero__bg-orb hero__bg-orb--2" />
        <div className="hero__bg-orb hero__bg-orb--3" />
      </div>

      <div className="hero__content">
        <div ref={eyebrowRef} className="hero__eyebrow">
          <span className="hero__eyebrow-dot" />
          Engenheiro de Software
        </div>

        <h1 ref={nameRef} className="hero__name">
          <span className="line">Arthur</span>
          <span className="line text-gradient">Maciel.</span>
        </h1>

        <p ref={roleRef} className="hero__role">
          <span className="hero__role-typed">{displayedText}</span>
          <span className="hero__role-cursor" aria-hidden="true" />
        </p>

        <p ref={descRef} className="hero__description">
          Construo sistemas que vão do backend ao mobile, da infraestrutura ao produto final.
          Formado em Java e Go, hoje trabalho com TypeScript, Flutter e Kubernetes —
          e amanhã com o que o problema pedir.
        </p>

        <div ref={actionsRef} className="hero__actions">
          <a href="#projects" className="btn btn-primary">
            Ver projetos
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn btn-outline">
            Entrar em contato
          </a>
        </div>
      </div>

      <div ref={scrollRef} className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
