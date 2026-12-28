import React, { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet'
import { Link, useSearchParams } from 'react-router-dom'
import { gsap } from 'gsap'
import Moldura from '@/components/site/Moldura'
import AlbumCard from '@/components/AlbumCard'
import AlbumModal from '@/components/AlbumModal'
import { FRENTES } from '@/components/prototipo/secoes/conteudo'
import { CATEGORIAS_ANTIGAS, albums } from '@/data/albums'

const quantas = (n) => (n === 1 ? '1 foto' : `${n} fotos`)
const TOTAL = albums.reduce((s, a) => s + a.media.filter((m) => m.type === 'image').length, 0)

// Sem escolha, a parede mostra um álbum por foto. Com uma cor escolhida, a página
// toma a cor e mostra todas as fotos daquela frente.
export default function GaleriaPage() {
  const [busca, setBusca] = useSearchParams()
  const [visor, setVisor] = useState(null)
  const parede = useRef(null)
  const pedida = busca.get('category')
  const frente = FRENTES.find((f) => f.id === (CATEGORIAS_ANTIGAS[pedida] || pedida))
  const escolhidos = frente ? albums.filter((a) => a.frente === frente.id) : []

  // no celular as cores correm de lado: a escolhida precisa aparecer
  const fila = useRef(null)
  useEffect(() => {
    const cor = fila.current.querySelector('[aria-pressed="true"]')
    fila.current.scrollLeft = cor.offsetLeft - (fila.current.clientWidth - cor.offsetWidth) / 2
  }, [frente])

  const estreou = useRef(false)
  useEffect(() => {
    if (!estreou.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      estreou.current = true
      return undefined
    }
    const ctx = gsap.context(() => {
      gsap.from('.gl-nome', { xPercent: -8, opacity: 0, duration: 0.5, ease: 'power3.out' })
      // só as primeiras: o resto está fora da tela
      gsap.from(gsap.utils.toArray('.album-card').slice(0, 8), { y: 48, opacity: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' })
    }, parede)
    return () => ctx.revert()
  }, [frente])

  const escolher = (id) => setBusca(id ? { category: id } : {}, { replace: true })
  const todasAsMidias = escolhidos.flatMap((a) => a.media)

  return (
    <Moldura>
      <Helmet>
        <title>Galeria | Moisés Nunes Comunicação Visual</title>
        <meta name="description" content="Fotos de trabalhos da Moisés Nunes: Finecap, São João de Riacho de Santana, Natal na Serra, fachadas, neon, brindes, fardamentos, peças em 3D e frotas." />
      </Helmet>

      <section
        ref={parede} className="gl" aria-labelledby="gl-titulo"
        style={frente && { '--fundo': frente.fundo, '--tinta': frente.tinta, '--sobre': frente.tinta === '#ffffff' ? '#01154a' : '#ffffff' }}
      >
        <div className="gl-cabeca">
          <h1 id="gl-titulo" className="gl-nome" style={{ '--letras': (frente?.nome || 'Galeria').length }}>{frente?.nome || 'Galeria'}</h1>
          <p role="status">
            {frente ? quantas(todasAsMidias.filter((m) => m.type === 'image').length) : `${TOTAL} fotos de trabalhos que saíram daqui`}
          </p>
        </div>

        <div ref={fila} className="gl-cores" role="group" aria-label="Escolher a frente de trabalho">
          <button type="button" aria-pressed={!frente} onClick={() => escolher('')}>Todos</button>
          {FRENTES.map((f) => (
            <button key={f.id} type="button" aria-pressed={f === frente} className="gl-cor" style={{ '--ponto': f.cor }} onClick={() => escolher(f.id)}>{f.nome}</button>
          ))}
        </div>

        {!frente && (
          <div className="gl-parede">
            {albums.map((a) => (
              <AlbumCard
                key={a.id} foto={a.media[a.capa || 0]} titulo={a.title} detalhe={quantas(a.media.filter((m) => m.type === 'image').length)}
                aoAbrir={() => setVisor({ titulo: a.title, midias: a.media })}
              />
            ))}
          </div>
        )}
        {escolhidos.map((a) => (
          <div key={a.id} className="gl-album">
            {escolhidos.length > 1 && <h2>{a.title}</h2>}
            <div className="gl-parede">
              {a.media.map((m) => (
                <AlbumCard
                  key={m.id} foto={m} titulo={m.title}
                  aoAbrir={() => setVisor({ titulo: a.title, midias: a.media, inicio: a.media.indexOf(m) })}
                />
              ))}
            </div>
          </div>
        ))}

        <div className="gl-fim">
          <p>Viu algo parecido com o que você precisa?</p>
          <Link to={frente ? `/contato?servico=${frente.id}#pedido` : '/contato#pedido'} className="pg-botao">Pedir orçamento</Link>
        </div>
      </section>

      <AlbumModal visor={visor} aoFechar={() => setVisor(null)} />
    </Moldura>
  )
}
