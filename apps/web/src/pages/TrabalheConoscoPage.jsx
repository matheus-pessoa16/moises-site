import React from 'react'
import { Helmet } from 'react-helmet'
import Moldura from '@/components/site/Moldura'
import Foto from '@/components/prototipo/secoes/Foto'
import { MONTAGEM } from '@/components/prototipo/secoes/conteudo'
import CareersForm from '@/components/CareersForm.jsx'

export default function TrabalheConoscoPage() {
  return (
    <Moldura>
      <Helmet>
        <title>Trabalhe conosco | Moisés Nunes Comunicação Visual</title>
        <meta name="description" content="Faça parte da equipe da Moisés Nunes Comunicação Visual, em Pau dos Ferros, RN. Envie seu currículo pelo site." />
      </Helmet>
      <section className="tc" aria-labelledby="tc-titulo">
        <div className="tc-convite">
          <h1 id="tc-titulo">Trabalhe conosco</h1>
          <p>Envie seu currículo e venha fazer parte da nossa equipe</p>
          <Foto foto={MONTAGEM[0]} sizes="(max-width: 767px) 100vw, 45vw" />
        </div>
        <CareersForm />
      </section>
    </Moldura>
  )
}
