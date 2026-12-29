import React from 'react'

export default function Foto({ foto, sizes, className }) {
  const { src, srcSet, width, height, alt, foco } = foto
  return (
    <img
      src={src} srcSet={srcSet} sizes={srcSet && sizes} width={width} height={height}
      alt={alt} className={className} style={foco && { objectPosition: foco.join(' ') }} loading="lazy" decoding="async"
    />
  )
}
