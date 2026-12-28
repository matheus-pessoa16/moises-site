import React, { useState } from 'react'
import { Helmet } from 'react-helmet'
import { useSearchParams } from 'react-router-dom'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import Moldura from '@/components/site/Moldura'
import Pedido from '@/components/prototipo/secoes/Pedido'
import { FRENTES } from '@/components/prototipo/secoes/conteudo'
import { INSTAGRAM_URL } from '@/config/site'
import { albums } from '@/data/albums'

const PORTA = albums.find((a) => a.id === 'frotas').media[1]

export default function ContatoPage() {
  const [busca] = useSearchParams()
  const servico = busca.get('servico')
  const [escolhida, setEscolhida] = useState(FRENTES.some((f) => f.id === servico) ? servico : '')

  return (
    <Moldura>
      <Helmet>
        <title>Contato | Moisés Nunes Comunicação Visual</title>
        <meta name="description" content="Fale com a Moisés Nunes Comunicação Visual, em Pau dos Ferros, RN. WhatsApp (84) 92176-8017, segunda a sexta das 7h30 às 17h30 e sábado das 8h às 12h." />
      </Helmet>

      <section className="co" aria-labelledby="co-titulo">
        <h1 id="co-titulo">Fale com a gente</h1>
        <WhatsAppLink message="Olá! Vim pelo site." className="co-numero">
          <span className="so-leitor">WhatsApp </span><span>(84)</span> <span>92176-8017</span>
        </WhatsAppLink>
        <div className="sv-acoes">
          <WhatsAppLink message="Olá! Vim pelo site." className="pg-botao">Chamar no WhatsApp</WhatsAppLink>
          <a href="tel:+5584921768017" className="pg-elo">Ligar</a>
        </div>
        <dl>
          <div><dt>E-mail</dt><dd><a href="mailto:moises.nunes.cvisual@outlook.com">moises.nunes.cvisual<wbr />@outlook.com</a></dd></div>
          <div><dt>Instagram</dt><dd><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@moisesnunescv</a></dd></div>
          <div><dt>Horário</dt><dd>Segunda a sexta, 7h30 às 17h30<br />Sábado, 8h às 12h</dd></div>
        </dl>
      </section>

      <Pedido escolhida={escolhida} aoEscolher={setEscolhida} />

      <figure className="co-porta">
        <img src={PORTA.url} srcSet={PORTA.srcSet} sizes="100vw" width={PORTA.width} height={PORTA.height} alt="Caminhonete adesivada na porta da loja Moisés Nunes" loading="lazy" decoding="async" />
        <figcaption>A porta da loja, em Pau dos Ferros, RN</figcaption>
      </figure>
    </Moldura>
  )
}
