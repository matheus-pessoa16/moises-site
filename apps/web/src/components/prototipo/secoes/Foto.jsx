import React from 'react'

export default function Foto({ foto, sizes, className }) {
  const { src, srcSet, width, height, alt } = foto
  return (
    <img
      src={src} srcSet={srcSet} sizes={srcSet && sizes} width={width} height={height}
      alt={alt} className={className} loading="lazy" decoding="async"
    />
  )
}
