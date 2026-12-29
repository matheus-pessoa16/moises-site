import React from 'react'
import { Link } from 'react-router-dom'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import './banner.css'

// A mesma condição de tela em pé do resto da página.
const EM_PE = '(max-width: 767.98px), (max-aspect-ratio: 9/10)'

const fontes = ({ url, largura }, tamanhos) => tamanhos
  .filter((l) => l < largura).concat(Math.min(largura, tamanhos.at(-1)))
  .map((l) => `${url}?w=${l}&q=80&auto=format ${l}w`).join(', ')

// A faixa da campanha: a arte inteira, de ponta a ponta, sem nenhum texto do site por cima.
export default function Banner({ banner, aoFalhar }) {
  const { computador, celular, descricao, clique, mensagem, pagina } = banner
  const arte = (
    <picture>
      <source media={EM_PE} srcSet={fontes(celular, [640, 960, 1440])} sizes="100vw" width={celular.largura} height={celular.altura} />
      <img
        src={`${computador.url}?w=1600&q=80&auto=format`} srcSet={fontes(computador, [1280, 1920, 2560])} sizes="100vw"
        width={computador.largura} height={computador.altura} alt={descricao} decoding="async" onError={aoFalhar}
      />
    </picture>
  )
  return (
    <section id="campanha" className="bn" tabIndex={-1} aria-label="Campanha">
      {clique === 'whatsapp' ? <WhatsAppLink message={mensagem || ''}>{arte}</WhatsAppLink>
        : clique === 'pagina' && pagina ? <Link to={pagina}>{arte}</Link>
          : arte}
    </section>
  )
}
