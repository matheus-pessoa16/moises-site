import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { gsap } from 'gsap'
import './visor.css'

const ICONE = { size: 24, strokeWidth: 1.75, 'aria-hidden': true }
const calmo = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const prender = gsap.utils.clamp

// A foto ocupa a tela inteira, sem texto. `abrir(ev, midias, inicio, quadro)`: a foto cresce a
// partir de `quadro`, o elemento onde ela já aparece na página; sem ele, a foto só acende.
export default function useVisor() {
  const [aberto, setAberto] = useState(false)
  const [conteudo, setConteudo] = useState(null)
  const abriu = useRef(null)

  const abrir = (ev, midias, inicio = 0, quadro = null) => {
    const botao = ev.currentTarget
    abriu.current = botao
    setConteudo({ midias, inicio, origem: quadro?.getBoundingClientRect() })
    setAberto(true)
  }
  const devolverFoco = (ev) => {
    ev.preventDefault()
    const botao = abriu.current
    if (!botao?.isConnected) return
    botao.dataset.voltando = '' // quem reage ao foco sabe que ninguém navegou até aqui
    botao.focus({ preventScroll: true })
    delete botao.dataset.voltando
  }

  const visor = (
    <Dialog.Root open={aberto} onOpenChange={setAberto}>
      <Dialog.Portal>
        <Dialog.Content className="ab vs" aria-describedby={undefined} onCloseAutoFocus={devolverFoco}>
          {conteudo && <Fotos {...conteudo} aoFechar={() => setAberto(false)} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
  return [abrir, visor]
}

// A foto inteira na tela e, ampliada, até onde ela pode correr para cada lado.
function medir({ width, height }) {
  const W = document.documentElement.clientWidth
  const H = window.innerHeight
  const cabe = Math.min(W / width, H / height)
  const w = width * cabe
  const h = height * cabe
  // ampliada, ela cobre a tela, com pelo menos o dobro do tamanho
  const k = Math.min(4, Math.max(2, W / w, H / h))
  return { W, H, w, h, k, limiteX: Math.max(0, (w * k - W) / 2), limiteY: Math.max(0, (h * k - H) / 2) }
}

function Fotos({ midias, inicio, origem, aoFechar }) {
  const varias = midias.length > 1
  const [atual, setAtual] = useState(inicio)
  const [ampliada, setAmpliada] = useState(false)
  const emZoom = useRef(false)
  const fotos = useRef([])
  const dedo = useRef(null)
  const [janela, api] = useEmblaCarousel({ loop: varias, startIndex: inicio, duration: 22, watchDrag: () => !emZoom.current })
  const midia = midias[atual]
  const video = midia.type === 'google-drive-video'

  const reduzir = useCallback((n, duration = 0.3) => {
    emZoom.current = false
    setAmpliada(false)
    if (fotos.current[n]) gsap.to(fotos.current[n], { x: 0, y: 0, scale: 1, duration: calmo() ? 0 : duration, ease: 'power3.out', overwrite: true })
  }, [])

  useEffect(() => {
    if (!api) return undefined
    const mudou = () => {
      reduzir(api.previousScrollSnap(), 0)
      setAtual(api.selectedScrollSnap())
    }
    api.on('select', mudou)
    return () => { api.off('select', mudou) }
  }, [api, reduzir])

  // virar o celular muda todas as medidas
  useEffect(() => {
    const virou = () => emZoom.current && reduzir(atual, 0)
    window.addEventListener('resize', virou)
    return () => window.removeEventListener('resize', virou)
  }, [atual, reduzir])

  // a chegada: a mesma foto sai do lugar dela na página e abre até o tamanho inteiro
  useLayoutEffect(() => {
    const img = fotos.current[inicio]
    if (!img || calmo()) return undefined
    const ctx = gsap.context(() => {
      if (!origem?.width) {
        gsap.from(img, { scale: 0.94, duration: 0.45, ease: 'power3.out' })
        return
      }
      const { W, H, w, h } = medir(midias[inicio])
      const scale = Math.max(origem.width / w, origem.height / h)
      const beiraX = Math.max(0, (W - origem.width / scale) / 2)
      const beiraY = Math.max(0, (H - origem.height / scale) / 2)
      gsap.fromTo(img, {
        x: origem.left + origem.width / 2 - W / 2,
        y: origem.top + origem.height / 2 - H / 2,
        scale,
        clipPath: `inset(${beiraY}px ${beiraX}px)`,
      }, { x: 0, y: 0, scale: 1, clipPath: 'inset(0px 0px)', duration: 0.5, ease: 'power3.inOut', clearProps: 'clipPath' })
    })
    return () => ctx.revert()
  }, [inicio, midias, origem])

  const mover = (x, y, duration) => {
    const { k, limiteX, limiteY } = medir(midia)
    gsap.to(fotos.current[atual], {
      x: prender(-limiteX, limiteX, x), y: prender(-limiteY, limiteY, y), scale: k,
      duration: calmo() ? 0 : duration, ease: 'power3.out', overwrite: true,
    })
  }
  // com o mouse, a foto corre conforme ele se aproxima de cada borda
  const seguirMouse = (ev, duration) => {
    const { W, H, limiteX, limiteY } = medir(midia)
    mover(limiteX * (1 - (2 * ev.clientX) / W), limiteY * (1 - (2 * ev.clientY) / H), duration)
  }
  const ampliar = () => {
    emZoom.current = true
    setAmpliada(true)
  }

  const clicar = (ev) => {
    if (dedo.current?.andou) return
    if (emZoom.current) {
      reduzir(atual)
      return
    }
    const { W, H, w, h, k } = medir(midia)
    const dx = ev.clientX - W / 2
    const dy = ev.clientY - H / 2
    // fora da foto, o toque fecha
    if (Math.abs(dx) > w / 2 || Math.abs(dy) > h / 2) {
      aoFechar()
      return
    }
    ampliar()
    if (dedo.current) mover(-dx * (k - 1), -dy * (k - 1), 0.35)
    else seguirMouse(ev, 0.35)
  }
  const encostar = (ev) => {
    const img = fotos.current[atual]
    dedo.current = ev.pointerType === 'mouse' ? null : {
      x: ev.clientX, y: ev.clientY, deX: gsap.getProperty(img, 'x'), deY: gsap.getProperty(img, 'y'), andou: false,
    }
  }
  const arrastar = (ev) => {
    if (!emZoom.current) return
    if (ev.pointerType === 'mouse') {
      seguirMouse(ev, 0.4)
      return
    }
    const d = dedo.current
    if (!d || !ev.isPrimary) return
    if (Math.hypot(ev.clientX - d.x, ev.clientY - d.y) > 8) d.andou = true
    if (d.andou) mover(d.deX + ev.clientX - d.x, d.deY + ev.clientY - d.y, 0.12)
  }

  const teclas = (ev) => {
    const passo = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key]
    if (!passo) return
    ev.preventDefault()
    if (emZoom.current) {
      const img = fotos.current[atual]
      mover(gsap.getProperty(img, 'x') + passo[0] * 240, gsap.getProperty(img, 'y') + passo[1] * 240, 0.3)
    } else if (passo[0] > 0) api?.scrollPrev()
    else if (passo[0] < 0) api?.scrollNext()
  }

  return (
    <div className={ampliada ? 'vs-tela vs-ampliada' : 'vs-tela'} onKeyDown={teclas}>
      <Dialog.Title className="so-leitor">Foto em tela cheia</Dialog.Title>
      <p className="so-leitor" aria-live="polite">{midia.title}{varias && `, ${atual + 1} de ${midias.length}`}</p>

      <Dialog.Close className="vs-tecla vs-fechar" aria-label="Fechar"><X {...ICONE} /></Dialog.Close>
      {!video && (
        <button
          type="button" className="vs-tecla vs-lupa" aria-label="Ampliar a foto" aria-pressed={ampliada}
          onClick={() => {
            if (emZoom.current) reduzir(atual)
            else {
              ampliar()
              mover(0, 0, 0.35)
            }
          }}
        >
          {ampliada ? <ZoomOut {...ICONE} /> : <ZoomIn {...ICONE} />}
        </button>
      )}
      {varias && (
        <>
          <button type="button" className="vs-tecla vs-antes" aria-label="Foto anterior" onClick={() => api?.scrollPrev()}><ArrowLeft {...ICONE} /></button>
          <button type="button" className="vs-tecla vs-depois" aria-label="Próxima foto" onClick={() => api?.scrollNext()}><ArrowRight {...ICONE} /></button>
        </>
      )}

      <div ref={janela} className="vs-janela">
        <div className="vs-fila">
          {midias.map((m, n) => (
            <div key={m.id} className="vs-slide" role="group" aria-roledescription="slide" aria-hidden={n !== atual}>
              {m.type === 'google-drive-video' ? (
                <div className="vs-video">
                  <iframe
                    src={`https://drive.google.com/file/d/${m.driveFileId}/preview`} title={m.title}
                    allow="autoplay; fullscreen" tabIndex={n === atual ? 0 : -1}
                  />
                  <a href={`https://drive.google.com/file/d/${m.driveFileId}/view`} target="_blank" rel="noopener noreferrer" tabIndex={n === atual ? 0 : -1}>
                    Abrir o vídeo no Google Drive
                  </a>
                </div>
              ) : (
                <div className="vs-foto" onClick={clicar} onPointerDown={encostar} onPointerMove={arrastar}>
                  {/* a versão pequena, que a página já carregou, segura o lugar até a grande chegar */}
                  <img
                    ref={(el) => { fotos.current[n] = el }}
                    src={m.url} srcSet={m.srcSet} sizes="100vw" width={m.width} height={m.height} alt={m.title}
                    style={{ backgroundImage: `url("${m.leve}")` }} loading={n === inicio ? 'eager' : 'lazy'} decoding="async" draggable={false}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Cobre a foto inteira: clicar em qualquer ponto dela abre. O ícone no canto só avisa.
export function BotaoFoto({ alt, onClick }) {
  return (
    <button type="button" className="vs-abrir" aria-label={`Ver em tela cheia: ${alt}`} onClick={onClick}>
      <span><Maximize2 size={20} strokeWidth={2} aria-hidden="true" /></span>
    </button>
  )
}
