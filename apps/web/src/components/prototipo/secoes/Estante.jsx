import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useParada from './useParada'
import { ESTANTE } from './conteudo'
import './palcos.css'

gsap.registerPlugin(ScrollTrigger)

const TOTAL = ESTANTE.length
const lado = (i, n) => (i === n ? 'vt-em-cena' : i < n ? 'vt-saiu' : 'vt-vem')

// Uma peça por vez, do tamanho da tela. A rolagem troca a peça e o mundo em volta dela.
export default function Estante({ aoPedir }) {
  const trilho = useRef(null)
  const palco = useRef(null)
  const [n, setN] = useState(0)
  const parada = useParada()
  const peca = ESTANTE[n]

  useEffect(() => {
    if (parada) return undefined
    const st = ScrollTrigger.create({
      trigger: trilho.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const i = Math.min(TOTAL - 1, Math.floor(progress * TOTAL))
        setN(i)
        // quanto da vez desta peça já passou: ela gira e cresce junto
        palco.current?.style.setProperty('--p', (progress * TOTAL - i).toFixed(3))
      },
    })
    return () => st.kill()
  }, [parada])

  // a peça acompanha o mouse, como quem olha de outro ângulo
  useEffect(() => {
    if (parada || !window.matchMedia('(pointer: fine)').matches) return undefined
    const alvo = palco.current.querySelector('.vt-pecas')
    const x = gsap.quickTo(alvo, 'x', { duration: 0.7, ease: 'power3' })
    const giro = gsap.quickTo(alvo, 'rotationY', { duration: 0.7, ease: 'power3' })
    gsap.set(alvo, { transformPerspective: 900 })
    const mover = (ev) => {
      const k = ev.clientX / window.innerWidth - 0.5
      x(k * 28)
      giro(k * 16)
    }
    const onde = palco.current
    onde.addEventListener('pointermove', mover)
    return () => onde.removeEventListener('pointermove', mover)
  }, [parada])

  const ver = (i) => {
    if (parada) {
      setN(i)
      return
    }
    const alto = trilho.current.offsetHeight - window.innerHeight
    const topo = trilho.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: topo + (alto * (i + 0.5)) / TOTAL, behavior: 'instant' })
  }

  return (
    <section ref={trilho} className={parada ? 'vt vt-parada' : 'vt'} style={{ '--pecas': TOTAL }} aria-labelledby="es-titulo">
      <div ref={palco} className="vt-palco" style={{ '--fundo': peca.fundo, '--tinta': peca.tinta, '--sobre': peca.tinta === '#ffffff' ? '#01154a' : '#ffffff', '--luz': peca.luz || '#ffffff' }}>
        <div className="vt-palavras" aria-hidden="true">
          {ESTANTE.map((p, i) => (
            <span key={p.nome} className={lado(i, n)} style={{ '--letras': p.nome.length }}>{p.nome}</span>
          ))}
        </div>

        <div className="vt-cabeca">
          <h2 id="es-titulo">Se não existe pronto, a gente faz</h2>
          <p>Impressão 3D, corte a laser, acrílico e MDF. Você traz a ideia ou um desenho, e ela vira peça.</p>
        </div>

        <div className="vt-pecas">
          {ESTANTE.map((p, i) => (
            <div key={p.nome} className={`vt-peca ${lado(i, n)}`} style={{ '--tamanho': p.tamanho }}>
              <img src={p.src} alt={i === n ? p.alt : ''} width={p.width} height={p.height} loading="lazy" />
            </div>
          ))}
        </div>

        <div className="vt-ficha">
          <h3>{peca.nome}</h3>
          <p>{peca.texto}</p>
          <a href="#pedido" className="vt-pedir" onClick={(ev) => aoPedir(ev, '3d')}>
            Pedir orçamento
            <span className="so-leitor"> de 3D e laser</span>
          </a>
        </div>

        <ul className="vt-escolha" aria-label="Peças">
          {ESTANTE.map((p, i) => (
            <li key={p.nome}>
              <button type="button" aria-pressed={i === n} aria-label={p.nome} onClick={() => ver(i)}>
                <img src={p.src} alt="" width={p.width} height={p.height} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
