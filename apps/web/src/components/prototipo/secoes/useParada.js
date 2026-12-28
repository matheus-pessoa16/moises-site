import { useEffect, useState } from 'react'

// movimento reduzido ou tela baixa demais para uma cena presa: mostra tudo parado
const PARADA = '(prefers-reduced-motion: reduce), (max-height: 479.98px)'

export default function useParada() {
  const [parada, setParada] = useState(() => window.matchMedia(PARADA).matches)
  useEffect(() => {
    const m = window.matchMedia(PARADA)
    const mudar = () => setParada(m.matches)
    m.addEventListener('change', mudar)
    return () => m.removeEventListener('change', mudar)
  }, [])
  return parada
}
