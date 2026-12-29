import React, { useEffect, useRef, useState } from 'react'
import { MapPin, Maximize2 } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useVisor from '@/components/site/Visor'
import { paraVisor } from '@/components/site/midias'
import Foto from './Foto'
import useParada from './useParada'
import { FESTAS } from './conteudo'
import './palcos.css'

gsap.registerPlugin(ScrollTrigger)

const TOTAL = FESTAS.length
const EM_PE = '(max-width: 767.98px), (max-aspect-ratio: 9/10)'
const primeira = (i) => (window.matchMedia(EM_PE).matches && FESTAS[i].abreEmPe) || 0

// Uma festa por vez. A rolagem ou o seletor de baixo trocam a festa, e a foto nova entra de lado.
export default function Eventos({ aoPedir }) {
  const trilho = useRef(null)
  const palco = useRef(null)
  const parada = useParada()
  const [abrir, visor] = useVisor()
  const [{ n, vista, antes, entra }, setCena] = useState(() => ({ n: 0, vista: primeira(0), antes: null, entra: '' }))
  const festa = FESTAS[n]
  const foto = festa.fotos[vista]

  // a foto anterior fica embaixo até a nova cobrir a tela
  const irPara = (i) => setCena((c) => (c.n === i ? c : {
    n: i, vista: primeira(i), antes: FESTAS[c.n].fotos[c.vista], entra: i > c.n ? 'ev-avanca' : 'ev-volta',
  }))
  const verFoto = (v) => setCena((c) => (c.vista === v ? c : {
    ...c, vista: v, antes: FESTAS[c.n].fotos[c.vista], entra: 'ev-acende',
  }))

  useEffect(() => {
    if (parada) return undefined
    const st = ScrollTrigger.create({
      trigger: trilho.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const i = Math.min(TOTAL - 1, Math.floor(progress * TOTAL))
        irPara(i)
        palco.current?.style.setProperty('--p', (progress * TOTAL - i).toFixed(3))
      },
    })
    return () => st.kill()
  }, [parada])

  const escolher = (i) => {
    if (parada) {
      irPara(i)
      return
    }
    const alto = trilho.current.offsetHeight - window.innerHeight
    const topo = trilho.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: topo + (alto * (i + 0.12)) / TOTAL, behavior: 'instant' })
  }

  // o fundo também abre a foto; quem usa teclado tem o botão ao lado das miniaturas
  const botaoTela = useRef(null)
  const verInteira = () => abrir({ currentTarget: botaoTela.current }, festa.fotos.map(paraVisor), vista)

  return (
    <section id="eventos" ref={trilho} className={parada ? 'ev ev-parada' : 'ev'} style={{ '--festas': TOTAL }} tabIndex={-1} aria-labelledby="ev-titulo">
      <div ref={palco} className="ev-palco" style={{ '--cor': festa.cor }}>
        <div className="ev-fotos" onClick={verInteira}>
          {[antes, foto].filter(Boolean).map((f) => (
            <div
              key={f.src} className={`ev-foto ${f.height > f.width ? 'ev-em-pe' : ''} ${f === foto ? entra : ''}`}
              aria-hidden={f !== foto || undefined} style={{ '--corte': f.corte }}
            >
              {/* a foto em pé não enche a tela deitada: a própria imagem, borrada, faz o resto do fundo */}
              {f.height > f.width && <img src={f.mini} alt="" className="ev-fundo" />}
              {/* na tela em pé, a foto deitada passa dos lados: precisa de mais do que a largura da tela */}
              <Foto foto={f} sizes={f.height > f.width ? '(max-width: 767px) 100vw, 60vw' : '(max-width: 767px) 130vw, 100vw'} />
            </div>
          ))}
        </div>

        <div className="ev-cabeca">
          <h2 id="ev-titulo">A festa também sai daqui</h2>
          <p>Do pórtico de entrada ao palco, com a sinalização no caminho, no Alto Oeste Potiguar</p>
        </div>

        <div className="ev-ficha">
          <div key={festa.id} className={antes ? 'ev-nome ev-nome-entra' : 'ev-nome'}>
            <h3>{festa.nome}</h3>
            <p className="ev-lugar"><MapPin size={20} strokeWidth={2} aria-hidden="true" />{festa.lugar}</p>
            <p>{festa.texto}</p>
          </div>
          <ul className="ev-minis" aria-label={`Fotos: ${festa.nome}`}>
            {festa.fotos.map((f, i) => (
              <li key={f.src}>
                <button type="button" aria-pressed={i === vista} aria-label={f.alt} onClick={() => verFoto(i)}>
                  <img src={f.mini} alt="" width="160" height="120" loading="lazy" />
                </button>
              </li>
            ))}
            <li>
              <button ref={botaoTela} type="button" className="ev-inteira" aria-label="Ver a foto em tela cheia" onClick={verInteira}>
                <Maximize2 size={22} strokeWidth={2} aria-hidden="true" />
              </button>
            </li>
          </ul>
          <a href="#pedido" className="ev-quero" onClick={(ev) => aoPedir(ev, 'eventos')}>
            Quero algo assim
            <span className="so-leitor">: {festa.nome}</span>
          </a>
        </div>

        <ul className="ev-festas" aria-label="Escolha a festa">
          {FESTAS.map((f, i) => (
            <li key={f.id}>
              <button
                type="button" aria-pressed={i === n} style={{ '--cor': f.cor }}
                className={i < n ? 'ev-vista' : undefined} onClick={() => escolher(i)}
              >
                <img src={f.fotos[0].mini} alt="" width="160" height="120" loading="lazy" />
                {f.nome}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {visor}
    </section>
  )
}
