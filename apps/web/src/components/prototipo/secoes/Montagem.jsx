import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Foto from './Foto'
import useParada from './useParada'
import { LOJA, MONTAGEM, MONTAGEM_TEXTO } from './conteudo'
import './palcos.css'

gsap.registerPlugin(ScrollTrigger)

// Cada foto sobe do chão por cima da anterior. A barra das 8 cores mede o caminho.
export default function Montagem() {
  const trilho = useRef(null)
  const parada = useParada()

  useEffect(() => {
    if (parada) return undefined
    const ctx = gsap.context(() => {
      const quadros = gsap.utils.toArray('.mt-quadro')
      const tl = gsap.timeline({
        scrollTrigger: { trigger: trilho.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      // cada foto fica um tempo parada antes de a próxima subir
      quadros.slice(1).forEach((q, n) => {
        const quando = 0.7 + n * 1.6
        tl.fromTo(q, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power2.inOut' }, quando)
          .fromTo(q.querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 1.3, ease: 'power2.out' }, quando)
          .to(quadros[n].querySelector('img'), { yPercent: -9, duration: 0.9, ease: 'power2.inOut' }, quando)
      })
      tl.fromTo('.mt-barra', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: tl.duration() + 0.6, ease: 'none' }, 0)
    }, trilho)
    return () => ctx.revert()
  }, [parada])

  return (
    <section id="montagem" className="mt" tabIndex={-1} aria-labelledby="mo-titulo">
      <div ref={trilho} className={parada ? 'mt-trilho mt-parada' : 'mt-trilho'} style={{ '--etapas': MONTAGEM.length }}>
        <div className="mt-palco">
          <div className="mt-cabeca">
            <h2 id="mo-titulo">Do chão à festa</h2>
            <p>{MONTAGEM_TEXTO}</p>
          </div>
          <ol className="mt-quadros">
            {MONTAGEM.map((m) => (
              <li key={m.src} className="mt-quadro">
                <Foto foto={m} sizes="(max-width: 767px) 130vw, 100vw" />
                <p>{m.legenda}</p>
              </li>
            ))}
          </ol>
          <div className="mt-barra" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-quem">
        <Foto foto={LOJA} sizes="(max-width: 767px) 100vw, 58vw" />
        <div>
          <p className="mo-forte">Há mais de 13 anos imprimindo a história da região</p>
          <p>
            Atendimento, gráfica rápida, fardamentos, materiais gráficos e fachadas são setores da mesma empresa.
            Cada um com gente que entende do assunto.
          </p>
          <Link to="/trabalhe-conosco">Trabalhe com a gente</Link>
        </div>
      </div>
    </section>
  )
}
