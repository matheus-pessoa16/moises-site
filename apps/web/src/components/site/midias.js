import { albums } from '@/data/albums'

// uma foto das seções no formato do visor
export const paraVisor = (f) => ({ id: f.src, type: 'image', title: f.alt, url: f.src, srcSet: f.srcSet, width: f.width, height: f.height, leve: f.leve })

// As fotos de uma frente para a tela cheia: primeiro as que a página mostra, depois o resto da
// galeria. As que também estão na galeria (`naGaleria`) usam a versão de lá e não se repetem.
export function midiasDaFrente(frente) {
  const daGaleria = albums.filter((a) => a.frente === frente.id).flatMap((a) => a.media).filter((m) => m.type === 'image')
  const naPagina = frente.fotos.map((f) => daGaleria.find((m) => m.id === f.naGaleria) || paraVisor(f))
  return [...naPagina, ...daGaleria.filter((m) => !naPagina.includes(m))]
}
