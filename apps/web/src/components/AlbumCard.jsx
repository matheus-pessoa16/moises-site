import React from 'react'
import { Play } from 'lucide-react'

// Uma foto da parede da galeria, inteira, com a legenda embaixo.
// O botão mora no título e cobre a foto: o clique vale nos dois.
export default function AlbumCard({ foto, titulo, detalhe, aoAbrir }) {
  const { url, srcSet, cartaz, width, height, title, type } = foto
  const video = type === 'google-drive-video'
  return (
    <article className="album-card" style={{ '--r': width / height }}>
      <div className="gl-quadro">
        <img
          src={video ? cartaz : url} srcSet={srcSet} sizes="(max-width: 767px) 92vw, 34vw"
          width={width} height={height} alt={titulo === title ? '' : title}
          className="object-contain" loading="lazy" decoding="async"
        />
        {video && <span className="gl-tocar"><Play size={28} strokeWidth={1.75} fill="currentColor" aria-hidden="true" /></span>}
      </div>
      <h3>
        <button type="button" onClick={(ev) => aoAbrir(ev, ev.currentTarget.closest('.album-card').querySelector('.gl-quadro'))}>
          {titulo}
          {detalhe && <span>{detalhe}</span>}
        </button>
      </h3>
    </article>
  )
}
