import React, { useEffect, useId, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
// o resolvedor do ESLint não conhece o ?raw do Vite
// eslint-disable-next-line import/no-unresolved
import desenho from '@/assets/abertura/simbolo.svg?raw'
import './simbolo.css'

// ângulo de cada braço no desenho, a partir do alto, no sentido do relógio
const ANGULOS = { ciano: 0, verde: 45, amarelo: 90, laranja: 135, vermelho: 180, grafite: 225, magenta: 270, azul: 315 }
const CAMADAS = [4, 3, 2, 1, 0]
const calmo = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// O símbolo com espessura. Com `cor`, gira até esse braço apontar para `alvo` e apaga os outros.
export default function Simbolo({ cor, alvo = 290, className = '' }) {
  const caixa = useRef(null)
  const roda = useRef(null)
  const angulo = useRef(0)
  const id = useId().replace(/:/g, '')
  const svg = useMemo(() => desenho
    .replace(/id="frente-(\w+)"/g, 'data-braco="$1"')
    .replace(/(id="|url\(#)/g, `$1${id}-`), [id])

  useEffect(() => {
    caixa.current.querySelectorAll('[data-braco]').forEach((b) => {
      b.classList.toggle('sb-apagado', Boolean(cor) && b.dataset.braco !== cor)
    })
    if (!cor) return undefined
    // pelo caminho mais curto a partir de onde está
    const destino = alvo - ANGULOS[cor]
    angulo.current += ((((destino - angulo.current) % 360) + 540) % 360) - 180
    const giro = gsap.to(roda.current, { rotation: angulo.current, duration: calmo() ? 0 : 0.7, ease: 'power2.inOut' })
    return () => giro.kill()
  }, [cor, alvo])

  return (
    <div ref={caixa} className={`sb ${className}`} aria-hidden="true">
      <div className="sb-plano">
        <div ref={roda} className="sb-roda">
          {CAMADAS.map((n) => (
            <div key={n} className={n ? 'sb-camada sb-lado' : 'sb-camada'} style={{ '--n': n }} dangerouslySetInnerHTML={{ __html: svg }} />
          ))}
        </div>
      </div>
    </div>
  )
}
