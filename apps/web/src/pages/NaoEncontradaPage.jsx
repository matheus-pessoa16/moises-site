import React from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import Moldura from '@/components/site/Moldura'

export default function NaoEncontradaPage() {
  return (
    <Moldura>
      <Helmet><title>Página não encontrada | Moisés Nunes Comunicação Visual</title></Helmet>
      <section className="nf">
        <h1>Esta página não existe</h1>
        <Link to="/" className="pg-botao">Voltar ao início</Link>
      </section>
    </Moldura>
  )
}
