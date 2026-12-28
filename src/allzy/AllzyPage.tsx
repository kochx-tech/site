import { useState, type CSSProperties } from 'react'
import { Footer } from '../components/Footer'
import { Reveal } from '../components/Reveal'
import { Symbol } from '../components/Symbol'
import { useLang } from '../i18n'
import { allzy, COLORS, type AreaId } from './content'
import { Splash } from './Splash'
import hoje from './img/hoje.webp'
import hoje2 from './img/hoje2.webp'
import falar from './img/falar.webp'
import entendi from './img/entendi.webp'
import corpo3d from './img/corpo3d.webp'
import agenda from './img/agenda.webp'
import ingles from './img/ingles.webp'
import simulacao from './img/simulacao.webp'
import carteira from './img/carteira.webp'
import devocional from './img/devocional.webp'
import barra from './img/barra.webp'
import widget from './img/widget.webp'
import noticias from './img/noticias.webp'
import iHoje from './img/i-hoje.webp'
import iCorpo from './img/i-corpo.webp'
import iRotina from './img/i-rotina.webp'
import iIngles from './img/i-ingles.webp'
import iFinancas from './img/i-financas.webp'
import iDevocional from './img/i-devocional.webp'
import iNoticias from './img/i-noticias.webp'

const SCREEN: Record<AreaId, string> = { hoje, corpo: corpo3d, rotina: agenda, ingles, financas: simulacao, devocional, noticias }
const ART: Record<AreaId, string> = { hoje: iHoje, corpo: iCorpo, rotina: iRotina, ingles: iIngles, financas: iFinancas, devocional: iDevocional, noticias: iNoticias }
const STEPS = [falar, entendi, hoje2]
const OUTSIDE = [barra, widget]
const MAIL = 'contato@kochx.com.br'

const tint = (a: AreaId) => ({ '--c': COLORS[a] }) as CSSProperties

function Phone({ src, alt }: { src: string; alt: string }) {
  return <img className="az-phone" src={src} alt={alt} width={720} height={1565} loading="lazy" decoding="async" />
}

export function AllzyPage() {
  const { lang, home, setLang } = useLang()
  const t = allzy[lang]
  const [pick, setPick] = useState(0)
  const mail = `mailto:${MAIL}?subject=${encodeURIComponent(t.end.subject)}`
  const names = Object.fromEntries(t.areas.list.filter((a) => !a.screen).map((a) => [a.id, a.name])) as Record<AreaId, string>
  const phrase = t.phrases.list[pick]
  const lit = new Set(phrase.out.map((o) => o.area))

  return (
    <div className="az" id="top">
      <header className="az-top">
        <div className="container az-top-in">
          <a className="az-lockup" href="#top" aria-label="Allzy, powered by KochX">
            <img src="/allzy-simbolo.svg" alt="" width={46} height={46} />
            <span>
              <b>Allzy</b>
              <small>Powered by <Symbol size={13} /> <em>KochX</em></small>
            </span>
          </a>
          <div className="az-top-end">
            <div className="lang" role="group" aria-label="Idioma / Language">
              <button className={lang === 'pt' ? 'on' : ''} onClick={() => setLang('pt')} aria-pressed={lang === 'pt'}>PT</button>
              <span aria-hidden="true">/</span>
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
            </div>
            <a className="az-back" href={home} aria-label={t.backLabel}>← {t.back}</a>
          </div>
        </div>
      </header>

      <main>
        <section className="az-hero az-mesh">
          <div className="container az-hero-in">
            <div>
              <p className="az-tag" style={tint('hoje')}>&gt;_ {t.status}</p>
              <h1>{t.hero.title[0]}<br />{t.hero.title[1]}</h1>
              <p className="az-sub">{t.hero.sub}</p>
              <div className="az-row">
                <a className="az-btn" style={tint('hoje')} href={mail}>{t.hero.cta}</a>
                <a className="az-btn line" href="#como">{t.hero.more}</a>
              </div>
            </div>
            <Splash label={t.hero.canvas} replay={t.hero.replay} />
          </div>
        </section>

        <section className="az-sec az-bone">
          <div className="container az-why">
            <Reveal>
              <h2>{t.why.title}</h2>
              <p className="az-sub">{t.why.p}</p>
            </Reveal>
            <ul className="az-links">
              {t.why.links.map((l, i) => (
                <Reveal as="li" key={l.a} delay={i * 0.1}>
                  <i style={tint(l.from)} /><b>{l.a}</b>
                  <i style={tint(l.to)} /><span>{l.b}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="az-sec az-lime" id="como">
          <div className="container">
            <Reveal className="az-head">
              <h2>{t.how.title}</h2>
              <p className="az-sub">{t.how.sub}</p>
            </Reveal>
            <ol className="az-steps">
              {t.how.steps.map((s, i) => (
                <Reveal as="li" key={s.t} delay={i * 0.12}>
                  <Phone src={STEPS[i]} alt={s.alt} />
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </Reveal>
              ))}
            </ol>
            <p className="az-note">{t.how.note}</p>
          </div>
        </section>

        <section className="az-sec">
          <div className="container">
            <Reveal className="az-head">
              <h2>{t.phrases.title}</h2>
              <p className="az-sub">{t.phrases.sub}</p>
            </Reveal>
            <div className="az-say">
              <div className="az-say-list">
                {t.phrases.list.map((p, i) => (
                  <button key={p.say} aria-pressed={i === pick} onClick={() => setPick(i)}>“{p.say}”</button>
                ))}
              </div>
              <div className="az-say-out" aria-live="polite">
                <div className="az-lights" aria-hidden="true">
                  {(['corpo', 'rotina', 'ingles', 'financas', 'devocional'] as AreaId[]).map((a) => (
                    <span key={a} className={lit.has(a) ? 'on' : ''} style={tint(a)}><i />{names[a]}</span>
                  ))}
                </div>
                {phrase.out.map((o, i) => (
                  <article key={`${pick}-${o.t}`} style={{ ...tint(o.area), animationDelay: `${i * 0.12}s` }}>
                    <p className="az-tag">{names[o.area]}</p>
                    <h3>{o.t}</h3>
                    <p>{o.d}</p>
                  </article>
                ))}
                <p className="az-note">{t.phrases.note}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="az-areas" id="areas">
          <div className="container">
            <Reveal className="az-head"><h2>{t.areas.title}</h2></Reveal>
            {t.areas.list.map((a) => (
              <article className="az-area" key={a.name} style={tint(a.id)}>
                <div className="az-area-txt">
                  <p className="az-tag">&gt;_ {a.name}</p>
                  <h3>{a.title}</h3>
                  <ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
                <img className="az-art" src={ART[a.id]} alt="" loading="lazy" decoding="async" />
                <div className="az-area-ph"><Phone src={a.screen ? carteira : SCREEN[a.id]} alt={a.alt} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="az-sec">
          <div className="container">
            <Reveal className="az-head"><h2>{t.outside.title}</h2></Reveal>
            <div className="az-out">
              {t.outside.items.map((o, i) => (
                <Reveal as="figure" key={o.t} delay={i * 0.1}>
                  <div><img src={OUTSIDE[i]} alt={o.alt} loading="lazy" decoding="async" /></div>
                  <figcaption><h3>{o.t}</h3><p>{o.d}</p></figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="az-sec az-bone">
          <div className="container">
            <Reveal className="az-head"><h2>{t.data.title}</h2></Reveal>
            <dl className="az-data">
              {t.data.items.map((d) => <div key={d.k}><dt>{d.k}</dt><dd>{d.v}</dd></div>)}
            </dl>
            <div className="az-two">
              <div>
                <h3>{t.data.notTitle}</h3>
                <ul className="az-not">{t.data.not.map((n) => <li key={n}>{n}</li>)}</ul>
              </div>
              <div>
                <h3>{t.faq.title}</h3>
                {t.faq.items.map((f, i) => (
                  <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="az-sec az-mesh az-end">
          <div className="container">
            <Reveal>
              <h2>{t.end.title}</h2>
              <p className="az-sub">{t.end.p}</p>
              <div className="az-row"><a className="az-btn" style={tint('hoje')} href={mail}>{t.end.cta}</a></div>
              <p className="az-kochx">{t.end.kochx} <a href={`${home}#contato`}>{t.end.kochxCta}</a></p>
              <p className="az-note">{t.credits}</p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer home={home} />
    </div>
  )
}
