// O roteiro: o que acontece em cada ponto da rolagem, de 0 a 100.
// Duas cenas: o crachá diante do símbolo e, atravessando o símbolo, o palco.
import { gsap } from 'gsap'

// Em que trecho cada texto aparece. Fora dele some inteiro (a passagem é do CSS),
// para a rolagem nunca parar com um texto pela metade.
export const TRECHOS = { cracha: [0, 9], palco: [60, 101] }

export function montarRoteiro({ estado: e, texto, retrato, trilho, aoRolar }) {
  // na chegada, o símbolo se monta sozinho, uma vez
  gsap.to(e.portal, { monta: 1, duration: 1.8, delay: 0.25, ease: 'none' })

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: trilho, start: 'top top', end: 'bottom bottom', scrub: 0.6,
      onUpdate: (st) => aoRolar?.(st.getVelocity()),
    },
    onUpdate() {
      const t = this.progress() * 100
      for (const [id, [de, ate]] of Object.entries(TRECHOS)) texto[id]?.classList.toggle('ab-ativa', t >= de && t < ate)
    },
  })

  // a tinta fica atrás do símbolo e se recolhe quando ele cresce
  gsap.set(e.tinta, retrato ? { x: 0.5, y: 0.3, alcance: 0.4 } : { x: 0.73, y: 0.47, alcance: 0.5 })
  tl.to(e.tinta, { passo: 45, duration: 100 }, 0)
  tl.to(e.tinta, { alcance: -0.5, forca: 0, duration: 22 }, 14)

  // 1. o crachá chega perto e sai pelo peito
  tl.to(e.cracha, { fora: 1, rx: -0.5, duration: 17, ease: 'power2.in' }, 5)

  // 2. o símbolo vai para o meio, gira um braço e você atravessa
  tl.to(e.portal, { centro: 1, duration: 28, ease: 'power2.inOut' }, 9)
  tl.to(e.portal, { giro: 1, duration: 60, ease: 'power1.inOut' }, 9)
  tl.to(e.portal, { aprox: 1, duration: 55, ease: 'power1.in' }, 17)
  tl.to(e.palco, { passou: 1, duration: 48, ease: 'power2.inOut' }, 22)
  tl.to(e, { foco: 9, duration: 20 }, 24)
  tl.to(e.palco, { plateia: 0.05, duration: 12, ease: 'power2.out' }, 66)

  // o palco, e o mesmo crachá de volta
  tl.set(e.cracha, { depois: 1, fora: 0, rx: 0, ry: 0.25 }, 74)
  tl.to(e.cracha, { volta: 1, duration: 12, ease: 'power3.out' }, 78)
  tl.to({}, { duration: 1 }, 99)

  return tl
}
