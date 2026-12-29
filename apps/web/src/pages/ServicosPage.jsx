import React, { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Moldura from '@/components/site/Moldura'
import { irPara } from '@/components/site/irPara'
import useVisor, { BotaoFoto } from '@/components/site/Visor'
import { midiasDaFrente } from '@/components/site/midias'
import Foto from '@/components/prototipo/secoes/Foto'
import useParada from '@/components/prototipo/secoes/useParada'
import { FRENTES } from '@/components/prototipo/secoes/conteudo'

gsap.registerPlugin(ScrollTrigger)

const cores = (f) => ({ '--cor': f.cor, '--fundo': f.fundo, '--tinta': f.tinta, '--sobre': f.tinta === '#ffffff' ? '#01154a' : '#ffffff' })
// quando as duas fotos são deitadas, elas dividem a coluna
const fotosDe = (f) => (f.fotos.every((x) => x.width / x.height > 1.3) ? f.fotos : f.fotos.slice(0, 1))

// Oito folhas de cor, uma sobre a outra, como num mostruário de tintas.
export default function ServicosPage() {
  const folhas = useRef(null)
  const parada = useParada()
  const [abrir, visor] = useVisor()

  useEffect(() => {
    if (parada) return undefined
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.sv-folha').forEach((folha) => {
        // a folha gruda no topo; quem mede a chegada é a marca parada antes dela
        gsap.fromTo(folha.querySelectorAll('img'), { scale: 1.2 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: folha.previousElementSibling, start: 'top bottom', end: 'top top', scrub: 0.4 },
        })
      })
    }, folhas)
    return () => ctx.revert()
  }, [parada])

  // pelo teclado, a folha coberta pela seguinte volta para a frente
  const descobrir = (ev) => {
    if ('voltando' in ev.target.dataset || !ev.target.matches(':focus-visible')) return
    const marca = ev.currentTarget.previousElementSibling
    const proxima = ev.currentTarget.nextElementSibling
    if (proxima && proxima.getBoundingClientRect().top < ev.target.getBoundingClientRect().bottom) marca.scrollIntoView({ behavior: 'instant' })
  }

  return (
    <Moldura>
      <Helmet>
        <title>Serviços | Moisés Nunes Comunicação Visual</title>
        <meta name="description" content="Fachadas, letreiros, gráfica rápida, brindes, fardamentos, eventos, 3D e laser e adesivação em Pau dos Ferros, RN. Veja as fotos e peça seu orçamento." />
      </Helmet>

      <section className="sv-abre" aria-labelledby="sv-titulo">
        <div className="sv-cabeca">
          <h1 id="sv-titulo">Tudo o que a gente faz</h1>
          <p>Cada cor do nosso símbolo é uma frente de trabalho</p>
        </div>
        <ul className="sv-lista">
          {FRENTES.map((f) => (
            <li key={f.id} style={cores(f)}>
              <a href={`#${f.id}`} onClick={irPara}>
                <span className="sv-nome">{f.nome}</span>
                <span className="sv-frase">{f.frase}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div ref={folhas} className="sv-folhas">
        {FRENTES.map((f) => (
          <React.Fragment key={f.id}>
            <div id={f.id} className="sv-marca" tabIndex={-1} aria-label={f.nome} role="group" />
            <section className="sv-folha" style={cores(f)} aria-labelledby={`sv-${f.id}`} onFocus={descobrir}>
              <div className="sv-dito">
                <h2 id={`sv-${f.id}`} style={{ '--letras': Math.max(...f.nome.split(' ').map((p) => p.length)) }}>{f.nome}</h2>
                <div>
                  <p>{f.frase}</p>
                  <ul>{f.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                  <div className="sv-acoes">
                    <Link to={`/contato?servico=${f.id}#pedido`} className="pg-botao">
                      Pedir orçamento<span className="so-leitor"> de {f.nome.toLowerCase()}</span>
                    </Link>
                    <Link to={`/galeria?category=${f.id}`} className="pg-elo">
                      Ver fotos<span className="so-leitor"> de {f.nome.toLowerCase()}</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="sv-fotos">
                {fotosDe(f).map((x, n) => (
                  <div key={x.src}>
                    <Foto foto={x} sizes="(max-width: 767px) 100vw, 44vw" />
                    <BotaoFoto alt={x.alt} onClick={(ev) => abrir(ev, midiasDaFrente(f), n, ev.currentTarget)} />
                  </div>
                ))}
              </div>
            </section>
          </React.Fragment>
        ))}
      </div>
      {visor}
    </Moldura>
  )
}
