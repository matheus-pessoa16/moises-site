import React, { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Moldura from '@/components/site/Moldura'
import Foto from '@/components/prototipo/secoes/Foto'
import useParada from '@/components/prototipo/secoes/useParada'
import { ESTANTE, LOJA, MONTAGEM } from '@/components/prototipo/secoes/conteudo'

gsap.registerPlugin(ScrollTrigger)

const SETORES = ['Atendimento', 'Gráfica rápida', 'Fardamentos', 'Materiais gráficos', 'Fachadas']

// as quatro primeiras peças da vitrine, em outra ordem para não repetir o mesmo começo
const peca = (n) => ESTANTE[n]
const VALORES = [
  { titulo: 'Qualidade', texto: 'Material bom e acabamento que aguenta ser visto de perto', peca: peca(2) },
  { titulo: 'Prazo', texto: 'O que foi combinado fica pronto no dia combinado', peca: peca(3) },
  { titulo: 'Novidade', texto: 'Impressão 3D, corte a laser e LED à disposição da sua ideia', peca: peca(0) },
  { titulo: 'Cuidado', texto: 'Cada peça nasce do pedido de alguém, não de um catálogo', peca: peca(1) },
]

export default function SobrePage() {
  const pagina = useRef(null)
  const parada = useParada()

  useEffect(() => {
    if (parada) return undefined
    const ctx = gsap.context(() => {
      // a foto da loja abre de um recorte até as bordas da tela
      gsap.fromTo('.so-loja', { clipPath: 'inset(0% 12% 0% 12%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: '.so-loja', start: 'top 85%', end: 'top 25%', scrub: 0.4 },
      })
      gsap.from('.so-valor img', {
        y: 60, rotation: (n) => (n % 2 ? 7 : -7), opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '.so-valores', start: 'top 65%' },
      })
    }, pagina)
    return () => ctx.revert()
  }, [parada])

  return (
    <Moldura>
      <Helmet>
        <title>Sobre | Moisés Nunes Comunicação Visual</title>
        <meta name="description" content="Conheça a Moisés Nunes Comunicação Visual, de Pau dos Ferros, RN: há mais de 13 anos com gráfica rápida, fardamentos, fachadas e cenografia de eventos na mesma empresa." />
      </Helmet>

      <div ref={pagina}>
        <section className="so-abre" aria-labelledby="so-titulo">
          <h1 id="so-titulo">Imprimindo a sua história</h1>
          <p>A frase está na parede da nossa loja, em Pau dos Ferros. Há mais de 13 anos ela vale para o cartão de visita e para o palco da festa.</p>
          <div className="so-loja"><Foto foto={LOJA} sizes="100vw" /></div>
        </section>

        <section className="so-casa" aria-labelledby="so-casa-titulo">
          <div>
            <h2 id="so-casa-titulo">Cinco setores, uma empresa só</h2>
            <p>Cada setor tem uma equipe que entende do assunto, com equipamento calibrado e programa atualizado. Quem pede uma fachada pode sair com a farda e o cartão resolvidos.</p>
          </div>
          <ul>{SETORES.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>

        <section className="so-equipe" aria-labelledby="so-equipe-titulo">
          <h2 id="so-equipe-titulo">Quem faz também monta</h2>
          <figure><Foto foto={MONTAGEM[0]} sizes="(max-width: 767px) 100vw, 50vw" /><figcaption>{MONTAGEM[0].legenda}</figcaption></figure>
          <figure><Foto foto={MONTAGEM[1]} sizes="(max-width: 767px) 100vw, 50vw" /><figcaption>{MONTAGEM[1].legenda}</figcaption></figure>
        </section>

        <section className="so-valores" aria-labelledby="so-valores-titulo">
          <h2 id="so-valores-titulo" className="so-leitor">O que nos move</h2>
          {VALORES.map((v) => (
            <div key={v.titulo} className="so-valor" style={{ '--fundo': v.peca.fundo, '--tinta': v.peca.tinta }}>
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
              <Foto foto={v.peca} />
            </div>
          ))}
        </section>

        <section className="so-fim" aria-labelledby="so-fim-titulo">
          <h2 id="so-fim-titulo">Vamos imprimir a sua?</h2>
          <div className="sv-acoes">
            <Link to="/contato#pedido" className="pg-botao">Pedir orçamento</Link>
            <Link to="/trabalhe-conosco" className="pg-elo">Trabalhe com a gente</Link>
          </div>
        </section>
      </div>
    </Moldura>
  )
}
