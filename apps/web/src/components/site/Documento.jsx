import React from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import Moldura from './Moldura'

// Páginas de leitura: Privacidade e Termos. O índice acompanha o texto no computador.
export default function Documento({ titulo, resumo, descricao, vigencia, secoes }) {
  return (
    <Moldura>
      <Helmet>
        <title>{`${titulo} | Moisés Nunes Comunicação Visual`}</title>
        <meta name="description" content={descricao} />
      </Helmet>
      <article className="do">
        <header className="do-abre">
          <h1>{titulo}</h1>
          <p>{resumo}</p>
          <p className="do-data">Em vigor desde {vigencia}</p>
        </header>
        <nav className="do-indice" aria-label="Índice">
          <ol>{secoes.map((s) => <li key={s.id}><Link to={`#${s.id}`}>{s.titulo}</Link></li>)}</ol>
        </nav>
        <div className="do-texto">
          {secoes.map((s, n) => (
            <section key={s.id} id={s.id} tabIndex={-1} aria-labelledby={`${s.id}-titulo`}>
              <h2 id={`${s.id}-titulo`}>{n + 1}. {s.titulo}</h2>
              {s.corpo}
            </section>
          ))}
        </div>
      </article>
    </Moldura>
  )
}
