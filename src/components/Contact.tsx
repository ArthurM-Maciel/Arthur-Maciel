import { useEffect, useRef, FormEvent, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiLinkedin, FiMail, FiArrowRight, FiSend } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
  {
    icon: <FiMail />,
    label: 'E-mail',
    value: 'marthurm05@gmail.com',
    href: 'mailto:marthurm05@gmail.com',
  },
  {
    icon: <FiLinkedin />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/arthur-maciel-741705267',
    href: 'https://www.linkedin.com/in/arthur-maciel-741705267',
  },
  {
    icon: <FiGithub />,
    label: 'GitHub',
    value: 'github.com/ArthurM-Maciel',
    href: 'https://github.com/ArthurM-Maciel',
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        x: -50,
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
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="section contact" id="contact" ref={sectionRef}>
      <div
        className="glow-blob"
        style={{ width: 500, height: 500, background: 'var(--purple)', top: '10%', right: '-10%' }}
      />

      <div className="container">
        <div className="contact__inner">
          <div ref={leftRef}>
            <p className="section-tag">Contato</p>
            <h2 className="section-title">
              Vamos <span>conversar</span>?
            </h2>
            <p className="section-sub">
              Tem um problema interessante pra resolver? Uma arquitetura pra discutir?
              Ou só quer trocar ideia sobre tech? Fico por aqui.
            </p>

            <div className="contact__links">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  <div className="contact__link-icon">{link.icon}</div>
                  <div className="contact__link-info">
                    <p className="contact__link-label">{link.label}</p>
                    <p className="contact__link-value">{link.value}</p>
                  </div>
                  <FiArrowRight className="contact__link-arrow" />
                </a>
              ))}
            </div>
          </div>

          <div ref={rightRef}>
            {submitted ? (
              <div
                style={{
                  height: '100%',
                  minHeight: 360,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  textAlign: 'center',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-hover)',
                  borderRadius: 'var(--radius)',
                  padding: 40,
                }}
              >
                <span style={{ fontSize: '3rem' }}>🎉</span>
                <h3 style={{ color: 'var(--text)', fontSize: '1.3rem', fontWeight: 700 }}>
                  Mensagem enviada!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Obrigado pelo contato. Retorno em breve!
                </p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Nome</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Conte sobre seu projeto ou ideia..."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary form-submit">
                  <FiSend />
                  Enviar mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
