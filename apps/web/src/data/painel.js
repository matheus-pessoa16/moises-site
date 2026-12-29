// O que foi publicado no painel, colocado aqui na montagem do site por tools/buscar-painel.js.
export const PAINEL = __PAINEL__

const LARGURAS = [640, 960, 1280, 1600, 2200]

// Uma foto do painel no formato que as seções usam. O recorte e o ponto principal são os que
// o cliente marcou; sem ponto marcado, vale o corte de cada seção.
export function fotoDoPainel({ url, largura, altura, crop, hotspot, alt }) {
  const { left = 0, right = 0, top = 0, bottom = 0 } = crop ?? {}
  const width = Math.round(largura * (1 - left - right))
  const height = Math.round(altura * (1 - top - bottom))
  const rect = crop ? `rect=${Math.round(largura * left)},${Math.round(altura * top)},${width},${height}&` : ''
  const em = (medida) => `${url}?${rect}${medida}&q=80&auto=format`
  const maior = Math.min(width, LARGURAS.at(-1))
  const larguras = [...LARGURAS.filter((l) => l < maior), maior]
  const lugar = (v, antes, depois) => `${Math.round(Math.min(1, Math.max(0, (v - antes) / (1 - antes - depois))) * 100)}%`
  return {
    id: url,
    naGaleria: url,
    src: em(`w=${Math.min(maior, 1280)}`),
    srcSet: larguras.map((l) => `${em(`w=${l}`)} ${l}w`).join(', '),
    leve: em(`w=${larguras[0]}`),
    mini: em('w=320&h=240&fit=crop'),
    width,
    height,
    alt: alt || '',
    foco: hotspot && [lugar(hotspot.x, left, right), lugar(hotspot.y, top, bottom)],
  }
}
