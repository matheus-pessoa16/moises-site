import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Simbolo from '../Simbolo'
import useVisor, { BotaoFoto } from '@/components/site/Visor'
import { midiasDaFrente } from '@/components/site/midias'
import Foto from './Foto'
import { FRENTES } from './conteudo'
import './palcos.css'

const proporcao = (f) => Math.min(1.8, f.width / f.height)

// Uma aba por cor. A cor escolhida se espalha pela seção inteira a partir do botão, como tinta.
export default function Frentes({ aoPedir }) {
  const [{ aberta, antes, x, y }, setTinta] = useState({ aberta: FRENTES[0].id, antes: FRENTES[0].fundo, x: 0, y: 0 })
  const [abrir, visor] = useVisor()
  const secao = useRef(null)
  const abas = useRef([])
  const estreou = useRef(false)
  const frente = FRENTES.find((f) => f.id === aberta)

  useEffect(() => {
    if (!estreou.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      estreou.current = true
      return undefined
    }
    const ctx = gsap.context(() => {
      const raio = Math.hypot(secao.current.offsetWidth, secao.current.offsetHeight)
      gsap.fromTo('.fr-tinta', { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${raio}px at ${x}px ${y}px)`, duration: 0.8, ease: 'power2.inOut' })
      gsap.from('.fr-nome', { xPercent: -12, opacity: 0, duration: 0.6, ease: 'power3.out' })
      gsap.from('.fr-texto > *', { opacity: 0, y: 14, duration: 0.4, stagger: 0.05, delay: 0.1, ease: 'power2.out' })
      // as fotos caem na mesa, uma depois da outra
      gsap.from('.fr-foto', { y: -70, rotation: (n) => (n ? 12 : -12), opacity: 0, duration: 0.6, stagger: 0.1, delay: 0.1, ease: 'power3.out' })
    }, secao)
    return () => ctx.revert()
  }, [aberta, x, y])

  const escolher = (n) => {
    if (FRENTES[n].id === aberta) return
    const b = abas.current[n].getBoundingClientRect()
    const s = secao.current.getBoundingClientRect()
    setTinta({ aberta: FRENTES[n].id, antes: frente.fundo, x: Math.round(b.left + b.width / 2 - s.left), y: Math.round(b.top + b.height / 2 - s.top) })
  }

  const teclas = (ev, n) => {
    const ultima = FRENTES.length - 1
    const para = { ArrowRight: n + 1, ArrowDown: n + 1, ArrowLeft: n - 1, ArrowUp: n - 1, Home: 0, End: ultima }[ev.key]
    if (para === undefined) return
    ev.preventDefault()
    const m = (para + FRENTES.length) % FRENTES.length
    escolher(m)
    abas.current[m].focus()
  }

  return (
    <section
      id="depois" ref={secao} className="fr" tabIndex={-1} aria-labelledby="fr-titulo"
      style={{ '--cor': frente.fundo, '--tinta': frente.tinta, '--sobre': frente.tinta === '#ffffff' ? '#01154a' : '#ffffff', backgroundColor: antes }}
    >
      <div className="fr-tinta" aria-hidden="true" />
      <Simbolo cor={frente.braco} className="fr-simbolo" />
      <div className="fr-cabeca">
        <h2 id="fr-titulo">Escolha pela cor</h2>
        <p>Cada cor do nosso símbolo é uma frente de trabalho</p>
      </div>

      <div className="fr-cores" role="tablist" aria-label="Frentes de trabalho">
        {FRENTES.map((f, n) => (
          <button
            key={f.id}
            ref={(el) => { abas.current[n] = el }}
            type="button"
            role="tab"
            id={`aba-${f.id}`}
            aria-selected={f.id === aberta}
            aria-controls="fr-painel"
            tabIndex={f.id === aberta ? 0 : -1}
            style={{ '--ponto': f.cor }}
            onClick={() => escolher(n)}
            onKeyDown={(ev) => teclas(ev, n)}
          >
            {f.nome}
          </button>
        ))}
      </div>

      <div id="fr-painel" className="fr-painel" role="tabpanel" aria-labelledby={`aba-${aberta}`}>
        <h3 className="fr-nome" style={{ '--letras': frente.nome.length }}>{frente.nome}</h3>
        <div className="fr-texto">
          <p>{frente.frase}</p>
          <ul>{frente.itens.map((i) => <li key={i}>{i}</li>)}</ul>
          <a href="#pedido" className="fr-pedir" onClick={(ev) => aoPedir(ev, frente.id)}>
            Pedir orçamento
            <span className="so-leitor"> de {frente.nome.toLowerCase()}</span>
          </a>
        </div>
        {/* as duas fotos ficam da mesma altura, cada uma na sua proporção */}
        <div className="fr-fotos" style={{ '--soma': frente.fotos.reduce((s, f) => s + proporcao(f), 0) }}>
          {frente.fotos.map((f, n) => (
            <div key={f.src} className="fr-foto" style={{ flexGrow: proporcao(f), aspectRatio: proporcao(f) }}>
              <Foto foto={f} sizes="(max-width: 767px) 60vw, 40vw" />
              <BotaoFoto alt={f.alt} onClick={(ev) => abrir(ev, midiasDaFrente(frente), n, ev.currentTarget)} />
            </div>
          ))}
        </div>
      </div>
      {visor}
    </section>
  )
}
