import React, { useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'

const ICONE = { size: 24, strokeWidth: 1.75, 'aria-hidden': true }

// A foto em tela cheia. `visor` é { titulo, midias, inicio }, ou null quando fechado.
export default function AlbumModal({ visor, aoFechar }) {
  // ao fechar, o foco volta para a foto que abriu
  const abriu = useRef(null)
  return (
    <Dialog.Root open={Boolean(visor)} onOpenChange={(aberto) => !aberto && aoFechar()}>
      <Dialog.Portal>
        <Dialog.Content
          className="ab gl-visor" aria-describedby={undefined}
          onOpenAutoFocus={() => { abriu.current = document.activeElement }}
          onCloseAutoFocus={() => abriu.current?.focus({ preventScroll: true })}
        >
          {visor && <Fotos {...visor} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Fotos({ titulo, midias, inicio = 0 }) {
  const [api, setApi] = useState(null)
  const [atual, setAtual] = useState(inicio)
  const varias = midias.length > 1

  useEffect(() => {
    if (!api) return undefined
    const mudou = () => setAtual(api.selectedScrollSnap())
    api.on('select', mudou)
    return () => api.off('select', mudou)
  }, [api])

  return (
    <Carousel setApi={setApi} opts={{ loop: varias, align: 'start', startIndex: inicio }} className="gl-carrossel" aria-label={titulo}>
      <div className="gl-barra">
        <Dialog.Title>{titulo}</Dialog.Title>
        <Dialog.Close className="gl-tecla" aria-label="Fechar"><X {...ICONE} /></Dialog.Close>
      </div>
      <CarouselContent className="ml-0 h-full">
        {midias.map((m, n) => (
          <CarouselItem key={m.id} className="gl-slide" aria-hidden={n !== atual}>
            {m.type === 'google-drive-video' ? (
              <div className="gl-video">
                <iframe
                  src={`https://drive.google.com/file/d/${m.driveFileId}/preview`} title={m.title}
                  allow="autoplay; fullscreen" tabIndex={n === atual ? 0 : -1}
                />
                <a href={`https://drive.google.com/file/d/${m.driveFileId}/view`} target="_blank" rel="noopener noreferrer" tabIndex={n === atual ? 0 : -1}>
                  Abrir o vídeo no Google Drive
                </a>
              </div>
            ) : (
              <img src={m.url} srcSet={m.srcSet} sizes="100vw" width={m.width} height={m.height} alt={m.title} loading="lazy" decoding="async" />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="gl-barra">
        <p aria-live="polite">
          {midias[atual].title}
          {varias && <span>{atual + 1} de {midias.length}</span>}
        </p>
        {varias && (
          <div className="gl-teclas">
            <button type="button" className="gl-tecla" aria-label="Foto anterior" onClick={() => api?.scrollPrev()}><ArrowLeft {...ICONE} /></button>
            <button type="button" className="gl-tecla" aria-label="Próxima foto" onClick={() => api?.scrollNext()}><ArrowRight {...ICONE} /></button>
          </div>
        )}
      </div>
    </Carousel>
  )
}
