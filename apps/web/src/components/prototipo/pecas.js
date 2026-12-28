// Conteúdo e arquivos da abertura "Do crachá ao palco", em duas cenas.
// peca-*.webp: peças recortadas para a cena 3D. As demais: fotos inteiras, para a versão parada.
const ARQUIVOS = import.meta.glob('@/assets/abertura/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
import SIMBOLO from '@/assets/abertura/simbolo.svg'

export const arquivo = (nome) => ARQUIVOS[`/src/assets/abertura/${nome}.webp`]

export { SIMBOLO }

export const PARADAS = [
  {
    id: 'cracha',
    titulo: 'Do crachá ao palco',
    texto: 'Comunicação visual em Pau dos Ferros, no Alto Oeste Potiguar',
    alt: 'Crachá roxo da Finecap 2024 com cordão, sobre uma mesa',
    foto: { nome: 'cracha-720', w: 720, h: 1280 },
  },
  {
    id: 'palco',
    titulo: 'Finecap 2024',
    texto: 'A mesma festa do\u00a0crachá',
    alt: 'Palco da Finecap 2024 à noite, com fogos e o público na praça',
    foto: { nome: 'palco-1920', w: 1920, h: 1280 },
  },
]
