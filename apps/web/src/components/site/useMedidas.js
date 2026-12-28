import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// A fonte e as cenas mudam a altura da página depois de carregar.
// O que anda preso à rolagem precisa medir tudo de novo.
export default function useMedidas(pagina) {
  useEffect(() => {
    const ro = new ResizeObserver(() => ScrollTrigger.refresh(true))
    ro.observe(pagina.current)
    return () => ro.disconnect()
  }, [pagina])
}
