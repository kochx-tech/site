import { useRef, useState } from 'react'
import { Footer } from '../components/Footer'
import { Reveal } from '../components/Reveal'
import { prefersReducedMotion } from '../hooks'
import { useLang } from '../i18n'
import { kovy } from './content'
import { KovyLogo } from './Logo'
import { DISTRICTS, FROM, ROUTE, STREETS, TO } from './map'
import pedidos from './img/pedidos.webp'
import entregador from './img/entregador.webp'
import filme from './img/filme.mp4'
import filmeCapa from './img/filme-capa.jpg'
import filmeEn from './img/filme-en.vtt?no-inline'

const MAIL = 'contato@kochx.com.br'
const mailto = (subject: string, body = '') => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

const HELP_ICON: Record<string, string> = {
  fix: 'M12 6v7M12 17.5v.1',
  better: 'M12 18V6M7 11l5-5 5 5',
  idea: 'M9.5 18h5M10.5 21h3M9.5 15c0-2-2.5-3-2.5-6a5 5 0 0 1 10 0c0 3-2.5 4-2.5 6z',
}

function CityMap({ label, from, to }: { label: string; from: string; to: string }) {
  const still = prefersReducedMotion()
  return (
    <svg className="kv-map" viewBox="0 40 1000 920" role="img" aria-label={label}>
      <path d={STREETS} className="kv-streets" />
      {DISTRICTS.map((d) => (
        <text key={d.name} x={d.x} y={d.y + (d.name === 'Bela Vista' ? -26 : d.name === 'Morada do Sol' ? 78 : 40)} textAnchor={d.x < 200 ? 'start' : d.x > 800 ? 'end' : 'middle'} className="kv-district">{d.name}</text>
      ))}
      <path d={ROUTE} className="kv-route-bg" />
      <path d={ROUTE} className="kv-route" pathLength={1} />
      <g className="kv-pin"><circle cx={FROM.x} cy={FROM.y} r="17" /><text x={FROM.x + 30} y={FROM.y + 10}>{from}</text></g>
      <g className="kv-pin end"><circle cx={TO.x} cy={TO.y} r="17" /><text x={TO.x - 30} y={TO.y + 10} textAnchor="end">{to}</text></g>
      {!still && (
        <g className="kv-rider" style={{ offsetPath: `path("${ROUTE}")` }}>
          <circle r="25" />
          <path d="M-11 -2Q-2 11 7 -2" /><circle className="dot" cx="11" cy="-7" r="3.6" />
        </g>
      )}
    </svg>
  )
}

/** Vídeo de apresentação. Só baixa quando a pessoa aperta o play (preload="none"). */
function Film({ play, label, subtitles }: { play: string; label: string; subtitles: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  return (
    <div className="kv-film">
      <video ref={video} src={filme} poster={filmeCapa} width={720} height={1280} preload="none" controls playsInline aria-label={label} onPlay={() => setStarted(true)}>
        {subtitles && <track kind="subtitles" src={filmeEn} srcLang="en" label="English" default />}
      </video>
      {!started && <button aria-label={play} onClick={() => { void video.current?.play(); video.current?.focus() }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></button>}
    </div>
  )
}

export function KovyPage() {
  const { lang, home, setLang } = useLang()
  const t = kovy[lang]
  const [on, setOn] = useState<string[]>(['orders', 'stock', 'pause'])
  const [qty, setQty] = useState(0)
  const [out, setOut] = useState<number[]>([2])
  const mods = t.plan.modules
  const nameOf = (id?: string) => mods.find((m) => m.id === id)?.name

  // Ligar traz o que a função precisa; desligar tira o que depende dela.
  const toggle = (id: string) =>
    setOn((cur) => {
      const m = mods.find((x) => x.id === id)!
      if (cur.includes(id)) return cur.filter((x) => x !== id && mods.find((y) => y.id === x)?.needs !== id)
      return [...cur, id, ...(m.needs && !cur.includes(m.needs) ? [m.needs] : [])]
    })
  const chosen = mods.filter((m) => on.includes(m.id))
  const planMail = mailto(t.plan.subject, `${t.plan.body}\n\n${chosen.map((m) => `- ${m.name}`).join('\n')}\n\n${t.plan.bodyEnd}`)
  const brl = (v: number) => `R$\u00a0${v.toFixed(2).replace('.', lang === 'pt' ? ',' : '.')}`
  const bestEach = Math.min(...t.supply.offers.map((o) => o.each[qty]))
  const shots = [pedidos, entregador]

  return (
    <div className="kv" id="top">
      <header className="kv-top">
        <div className="container">
          <a href="#top" aria-label="Kovy"><KovyLogo width={96} /></a>
          <div>
            <div className="lang" role="group" aria-label="Idioma / Language">
              <button className={lang === 'pt' ? 'on' : ''} onClick={() => setLang('pt')} aria-pressed={lang === 'pt'}>PT</button>
              <span aria-hidden="true">/</span>
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
            </div>
            <a className="kv-back" href={home} aria-label={t.backLabel}>← {t.back}</a>
          </div>
        </div>
      </header>

      <main>
        <section className="kv-hero">
          <div className="container">
            <div>
              <p className="kv-pill">{t.status}</p>
              <h1>{t.hero.title}</h1>
              <p className="kv-lead">{t.hero.sub}</p>
              <div className="kv-row">
                <a className="kv-btn" href={mailto(t.plan.subject, t.plan.bodyEnd)}>{t.hero.cta}</a>
                <a className="kv-btn ghost" href="#plano">{t.hero.more}</a>
              </div>
            </div>
            <figure>
              <CityMap label={t.hero.map} from={t.hero.from} to={t.hero.to} />
              <figcaption><b>{t.hero.card}</b>{t.hero.cardSub}</figcaption>
            </figure>
          </div>
        </section>

        <section className="kv-sec kv-soft" id="video">
          <div className="container kv-two">
            <Reveal>
              <h2>{t.film.title}</h2>
              <p className="kv-lead">{t.film.p}</p>
              <ul className="kv-ticks">{t.film.list.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="kv-film-note">{t.film.note}</p>
            </Reveal>
            <Film play={t.film.play} label={t.film.label} subtitles={lang === 'en'} />
          </div>
        </section>

        <section className="kv-sec">
          <div className="container">
            <Reveal as="h2">{t.pains.title}</Reveal>
            <div className="kv-pains">
              <div className="kv-pains-h" aria-hidden="true"><span>{t.pains.before}</span><span>{t.pains.after}</span></div>
              {t.pains.list.map((p) => (
                <Reveal key={p.a} className="kv-pain"><p>{p.a}</p><p>{p.b}</p></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="kv-sec kv-violet" id="plano">
          <div className="container">
            <Reveal><h2>{t.plan.title}</h2><p className="kv-lead">{t.plan.sub}</p></Reveal>
            <div className="kv-plan">
              <div className="kv-mods">
                {mods.map((m) => {
                  const active = on.includes(m.id)
                  return (
                    <button key={m.id} role="switch" aria-checked={active} disabled={m.required} className={active ? 'on' : ''} onClick={() => toggle(m.id)}>
                      <span><b>{m.name}</b><small>{m.d}</small>{(m.required || m.needs) && <em>{m.required ? t.plan.included : `${t.plan.needs}: ${nameOf(m.needs)}`}</em>}</span>
                      <i aria-hidden="true" />
                    </button>
                  )
                })}
              </div>
              <aside aria-live="polite">
                <p>{t.plan.box}</p>
                <strong>{chosen.length} <small>{t.plan.count[chosen.length === 1 ? 0 : 1]}</small></strong>
                <dl>{t.plan.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <a className="kv-btn" href={planMail}>{t.plan.cta}</a>
                <p className="kv-note">{t.plan.note}</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="kv-sec">
          <div className="container kv-two">
            <Reveal><h2>{t.stock.title}</h2><p className="kv-lead">{t.stock.sub}</p></Reveal>
            <div className="kv-stock">
              <div>
                <h3>{t.stock.ing}</h3>
                {t.stock.items.map((n, i) => {
                  const gone = out.includes(i)
                  return (
                    <button key={n} aria-pressed={gone} className={gone ? 'gone' : ''} onClick={() => setOut((c) => (gone ? c.filter((x) => x !== i) : [...c, i]))}>
                      <b>{n}</b><span>{gone ? t.stock.out : t.stock.ok}</span>
                    </button>
                  )
                })}
              </div>
              <div aria-live="polite">
                <h3>{t.stock.menu}</h3>
                {t.stock.dishes.map((d) => {
                  const off = d.r.some((x) => out.includes(x))
                  return <p key={d.n} className={off ? 'off' : ''}><b>{d.n}</b><span>{off ? t.stock.off : t.stock.on}</span></p>
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="kv-sec kv-night">
          <div className="container kv-two">
            <Reveal><h2>{t.multi.title}</h2><p className="kv-lead">{t.multi.p}</p></Reveal>
            <Reveal className="kv-split" delay={0.1}>
              <div className="kv-order"><b>{t.multi.order}</b><span>{t.multi.parts.flatMap((p) => p.i).join(' · ')}</span></div>
              <svg viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0C200 45 100 25 100 70M200 0C200 45 300 25 300 70" /></svg>
              <div className="kv-parts">
                {t.multi.parts.map((p) => (
                  <div key={p.s}><b>{p.s}</b><ul>{p.i.map((x) => <li key={x}>{x}</li>)}</ul><small>{t.multi.own}</small></div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="kv-sec kv-soft" id="entre-lojas">
          <div className="container kv-two">
            <Reveal>
              <h2>{t.supply.title}</h2>
              <p className="kv-lead">{t.supply.p}</p>
              <ul className="kv-ticks">{t.supply.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
            <Reveal className="kv-supply" delay={0.1}>
              <h3>{t.supply.item}</h3>
              <div className="kv-qty" role="group" aria-label={t.supply.pick}>
                {t.supply.qty.map((q, i) => <button key={q} aria-pressed={qty === i} onClick={() => setQty(i)}>{q}</button>)}
              </div>
              <div className="kv-offers" aria-live="polite">
                {t.supply.offers.map((o) => {
                  const best = o.each[qty] === bestEach
                  return (
                    <div key={o.s} className={best ? 'best' : ''}>
                      <p><b>{o.s}</b>{best && <em>{t.supply.best}</em>}</p>
                      <p><strong>{brl(o.each[qty])}</strong> {t.supply.each}</p>
                      <small>{t.supply.total}: {brl(o.each[qty] * t.supply.units[qty])}</small>
                    </div>
                  )
                })}
              </div>
              <small className="kv-supply-note">{t.supply.note}</small>
            </Reveal>
          </div>
        </section>

        <section className="kv-sec">
          <div className="container">
            <Reveal as="h2">{t.delivery.title}</Reveal>
            <div className="kv-fleet">
              {t.delivery.list.map((f) => <div key={f.t}><h3>{f.t}</h3><p>{f.d}</p></div>)}
              <div className="kv-code"><div><h3>{t.delivery.codeT}</h3><p>{t.delivery.codeD}</p></div><strong aria-hidden="true">3816</strong></div>
            </div>
          </div>
        </section>

        <section className="kv-sec kv-soft">
          <div className="container kv-two">
            <Reveal><h2>{t.wpp.title}</h2><ul className="kv-ticks">{t.wpp.points.map((p) => <li key={p}>{p}</li>)}</ul></Reveal>
            <Reveal as="figure" className="kv-chat" delay={0.1}>
              {t.wpp.chat.map((m) => <p key={m.t} className={m.me ? 'me' : ''}>{m.t}</p>)}
              <figcaption>{t.wpp.label}</figcaption>
            </Reveal>
          </div>
        </section>

        <section className="kv-sec kv-night" id="suporte">
          <div className="container kv-two">
            <Reveal>
              <h2>{t.help.title}</h2>
              <p className="kv-lead">{t.help.p}</p>
              <div className="kv-row">
                <a className="kv-btn" href={mailto(t.help.subject)}>{t.help.cta}</a>
                <a className="kv-btn ghost" href="https://www.instagram.com/kochx.tech" target="_blank" rel="noopener noreferrer">@kochx.tech</a>
              </div>
            </Reveal>
            <Reveal as="ul" className="kv-help" delay={0.1}>
              {t.help.list.map((h) => (
                <li key={h.k} className={h.k}>
                  <a href={mailto(`${t.help.subject}: ${h.t}`)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={HELP_ICON[h.k]} /></svg>
                    <span><b>{h.t}</b><small>{h.d}</small></span>
                  </a>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="kv-sec">
          <div className="container">
            <Reveal><h2>{t.screens.title}</h2><p className="kv-lead">{t.screens.sub}</p></Reveal>
            <div className="kv-shots">
              {t.screens.list.map((n, i) => <figure key={n}><img src={shots[i]} alt={n} loading="lazy" decoding="async" /><figcaption>{n}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section className="kv-sec kv-soft">
          <div className="container">
            <Reveal as="h2">{t.road.title}</Reveal>
            <ol className="kv-road">
              {t.road.list.map((r, i) => <li key={r.k} className={i === 1 ? 'now' : i === 0 ? 'done' : ''}><span>{r.k}</span><h3>{r.t}</h3><p>{r.d}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="kv-sec">
          <div className="container kv-two kv-faq">
            <h2>{t.faq.title}</h2>
            <div>{t.faq.items.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>

        <section className="kv-sec kv-violet kv-end">
          <div className="container kv-two">
            <Reveal>
              <h2>{t.end.title}</h2>
              <p className="kv-lead">{t.end.p}</p>
              <div className="kv-row">
                <a className="kv-btn" href={mailto(t.plan.subject, t.plan.bodyEnd)}>{t.end.cta}</a>
                <a className="kv-btn ghost" href="https://www.instagram.com/kochx.tech" target="_blank" rel="noopener noreferrer">@kochx.tech</a>
              </div>
            </Reveal>
            <Reveal delay={0.1}><ul className="kv-qs">{t.end.qs.map((q) => <li key={q}>{q}</li>)}</ul></Reveal>
          </div>
          <div className="container kv-fine"><KovyLogo width={140} /><p>{t.end.by}<br />{t.end.osm}</p></div>
        </section>
      </main>
      <Footer home={home} />
    </div>
  )
}
