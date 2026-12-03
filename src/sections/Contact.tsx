import { useState } from 'react'
import { Reveal, Rule } from '../components/Reveal'
import { useLang } from '../i18n'

export function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* sem permissão de área de transferência: o link mailto continua funcionando */
    }
  }

  return (
    <section id="contato" className="section bone contact">
      <div className="container">
        <Reveal as="p" className="label">{c.label}</Reveal>
        <Reveal as="h2" className="display display-md" delay={0.05}>
          {c.title[0]}
          <br />
          {c.title[1]}
        </Reveal>

        <Reveal className="mail" delay={0.15}>
          <a className="mail-link" href={`mailto:${c.email}`}>
            {c.email}
            <span className="mail-arrow" aria-hidden="true">↗</span>
          </a>
          <button className="copy" onClick={copy} aria-live="polite">
            {copied ? c.copied : c.copy}
          </button>
        </Reveal>

        <Rule delay={0.2} />
        <Reveal className="quote" delay={0.25}>
          <p className="quote-text">{c.quote}</p>
          <p className="caption">{c.quoteRef}</p>
        </Reveal>
      </div>
    </section>
  )
}
