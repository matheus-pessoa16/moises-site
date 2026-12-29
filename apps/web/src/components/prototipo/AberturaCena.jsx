import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { criarCena } from './cena'
import { montarRoteiro } from './roteiro'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { PARADAS, SIMBOLO, arquivo } from './pecas'

gsap.registerPlugin(ScrollTrigger)

const SEM_MOVIMENTO = '(prefers-reduced-motion: reduce), (max-height: 479px)'
const RETRATO = '(max-width: 767.98px), (max-aspect-ratio: 9/10)'

function useMedia(consulta) {
  const [vale, setVale] = useState(() => window.matchMedia(consulta).matches)
  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const mudar = () => setVale(mq.matches)
    mudar()
    mq.addEventListener('change', mudar)
    return () => mq.removeEventListener('change', mudar)
  }, [consulta])
  return vale
}

// A primeira cena é também a primeira tela do site: leva o título e os botões.
function Fala({ parada, seguinte, aoIr }) {
  const primeira = parada.id === 'cracha'
  const Titulo = primeira ? 'h1' : 'h2'
  return (
    <>
      <Titulo>{primeira ? <><span>Do crachá</span> <span>ao palco</span></> : parada.titulo}</Titulo>
      <p>{parada.texto}</p>
      {primeira && (
        <div className="ab-acoes">
          <WhatsAppLink className="ab-botao ab-principal" message="Olá! Quero pedir um orçamento.">Falar no WhatsApp</WhatsAppLink>
          <a href={`#${seguinte}`} className="ab-botao ab-segundo" onClick={aoIr}>Ver serviços</a>
        </div>
      )}
    </>
  )
}

function Animada({ retrato, seguinte, aoFalhar, aoIr }) {
  const trilho = useRef(null)
  const tela = useRef(null)
  const canvas = useRef(null)
  const tinta = useRef(null)
  const texto = useRef({})

  useEffect(() => {
    let cena
    try {
      cena = criarCena(canvas.current, {
        retrato,
        canvasTinta: tinta.current,
      })
    } catch (erro) {
      console.warn('Abertura: sem WebGL, mostrando as fotos paradas.', erro)
      aoFalhar()
      return undefined
    }

    const ctx = gsap.context(() => {
      montarRoteiro({
        estado: cena.estado,
        texto: texto.current,
        retrato,
        trilho: trilho.current,
        aoRolar: (v) => cena.empurrar(v / 2600),
      })
    })

    const medir = () => {
      if (!tela.current) return // a página já está saindo
      const fim = texto.current.cracha.querySelector('.ab-acoes').getBoundingClientRect().bottom
      cena.medir(tela.current.clientWidth, tela.current.clientHeight, fim - tela.current.getBoundingClientRect().top + 12)
    }
    medir()
    // a fonte chega depois e muda a altura do texto
    const ro = new ResizeObserver(medir)
    ro.observe(tela.current)
    ro.observe(texto.current.cracha)

    // Só desenha enquanto a abertura está na tela.
    let quadro = 0
    const girar = (agora) => {
      cena.pintar(agora)
      quadro = requestAnimationFrame(girar)
    }
    const io = new IntersectionObserver(([alvo]) => {
      cancelAnimationFrame(quadro)
      if (alvo.isIntersecting) quadro = requestAnimationFrame(girar)
    })
    io.observe(trilho.current)

    const mover = (ev) => {
      if (ev.pointerType !== 'mouse') return
      cena.mirar((ev.clientX / window.innerWidth) * 2 - 1, 1 - (ev.clientY / window.innerHeight) * 2)
    }
    const perdeu = (ev) => { ev.preventDefault(); aoFalhar() }
    const alvo = canvas.current
    window.addEventListener('pointermove', mover, { passive: true })
    alvo.addEventListener('webglcontextlost', perdeu)
    cena.carregarTudo().catch(aoFalhar)

    return () => {
      cancelAnimationFrame(quadro)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', mover)
      alvo.removeEventListener('webglcontextlost', perdeu)
      ctx.revert()
      cena.soltar()
    }
  }, [retrato, aoFalhar])

  return (
    <section ref={trilho} className="ab-trilho">
      <div ref={tela} className="ab-tela">
        <canvas ref={tinta} className="ab-canvas" aria-hidden="true" />
        <canvas ref={canvas} className="ab-canvas" aria-hidden="true" />
        <div className="ab-frente">
          {PARADAS.map((p, n) => (
            <div
              key={p.id} ref={(el) => { if (el) texto.current[p.id] = el }}
              className={`ab-legenda ab-legenda-${p.id}${n === 0 ? ' ab-ativa' : ''}`}
            >
              <Fala parada={p} seguinte={seguinte} aoIr={aoIr} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Movimento reduzido, tela muito baixa ou sem WebGL: as fotos, paradas, em sequência.
function Parada({ seguinte, aoIr }) {
  const [cracha, palco] = PARADAS
  return (
    <section className="ab-parada">
      <div className="ab-parada-abre">
        <div className="ab-parada-fala"><Fala parada={cracha} seguinte={seguinte} aoIr={aoIr} /></div>
        {/* o mesmo portal da cena, parado: o palco visto pelo vão do símbolo */}
        <div className="ab-portal">
          <img className="ab-portal-festa" src={arquivo(palco.foto.nome)} alt={palco.alt} />
          <img className="ab-portal-simbolo" src={SIMBOLO} alt="" />
        </div>
      </div>
      <figure>
        <figcaption><Fala parada={palco} seguinte={seguinte} aoIr={aoIr} /></figcaption>
        <img src={arquivo(palco.foto.nome)} alt="" width={palco.foto.w} height={palco.foto.h} loading="lazy" decoding="async" />
      </figure>
    </section>
  )
}

// `seguinte` é o id da seção para onde o botão "Ver serviços" leva: a campanha, quando há uma, ou os serviços
export default function AberturaCena({ seguinte, aoIr }) {
  const semMovimento = useMedia(SEM_MOVIMENTO)
  const retrato = useMedia(RETRATO)
  const [falhou, setFalhou] = useState(false)
  const aoFalhar = React.useCallback(() => setFalhou(true), [])
  return (
    semMovimento || falhou
      ? <Parada seguinte={seguinte} aoIr={aoIr} />
      : <Animada key={retrato ? 'retrato' : 'paisagem'} retrato={retrato} seguinte={seguinte} aoFalhar={aoFalhar} aoIr={aoIr} />
  )
}
