// Conteúdo e arquivos da abertura "Do crachá ao palco", em duas cenas.
// peca-*.webp: peças recortadas para a cena 3D. As demais: fotos inteiras, para a versão parada.
const ARQUIVOS = import.meta.glob('@/assets/abertura/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})
// as que o cliente trocou no painel, baixadas na montagem do site
const DO_PAINEL = import.meta.glob('@/assets/painel/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
import SIMBOLO from '@/assets/abertura/simbolo.svg'
import { PAINEL } from '@/data/painel'

const { abertura } = PAINEL
export const arquivo = (nome) => DO_PAINEL[`/src/assets/painel/${nome}.webp`] ?? ARQUIVOS[`/src/assets/abertura/${nome}.webp`]

// As faíscas e a plateia recortada foram feitas em cima da foto original do palco.
export const PALCO_ORIGINAL = !abertura?.palcoNovo
// onde está o palco na foto (de 0 a 1, com o zero embaixo): no vão e, na tela em pé, também no fim
export const CENTRO_PALCO = PALCO_ORIGINAL
  ? { u: 0.6, v: 0.58, cheio: 0.56 }
  : { u: abertura.foco.x, v: 1 - abertura.foco.y, cheio: abertura.foco.x }
export const CORDAO = {
  roxo: ['#4a0d70', '#b25be6'], azul: ['#0c2f8f', '#5b8be6'], verde: ['#0b5a2c', '#4fcf83'],
  vermelho: ['#8c0f1f', '#f06a78'], preto: ['#15161c', '#7d8190'],
}[abertura?.cordao || 'roxo']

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
    titulo: abertura?.titulo || 'Finecap 2024',
    texto: abertura?.texto || 'A mesma festa do\u00a0crachá',
    alt: abertura?.alt || 'Palco da Finecap 2024 à noite, com fogos e o público na praça',
    foto: { nome: 'palco-1920', w: 1920, h: PALCO_ORIGINAL ? 1280 : Math.round((1920 * abertura.altura) / abertura.largura) },
  },
]
