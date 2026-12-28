import React from 'react'
import { Link } from 'react-router-dom'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import { INSTAGRAM_URL } from '@/config/site'

export default function Rodape() {
  return (
    <footer className="ro">
      <div className="ro-marca">
        <p>
          Moisés Nunes Comunicação Visual
          <span>Do crachá ao palco</span>
        </p>
      </div>
      <address>
        <h2>Contato</h2>
        <WhatsAppLink message="Olá! Vim pelo site.">(84) 92176-8017</WhatsAppLink>
        <a href="mailto:moises.nunes.cvisual@outlook.com">moises.nunes.cvisual@outlook.com</a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@moisesnunescv no Instagram</a>
        <p>Pau dos Ferros, RN</p>
      </address>
      <div className="ro-horario">
        <h2>Horário de atendimento</h2>
        <p>Segunda a sexta, 7h30 às 17h30</p>
        <p>Sábado, 8h às 12h</p>
      </div>
      <nav aria-label="Outras páginas">
        <h2>Páginas</h2>
        <Link to="/servicos">Serviços</Link>
        <Link to="/galeria">Galeria</Link>
        <Link to="/sobre">Sobre</Link>
        <Link to="/contato">Contato</Link>
        <Link to="/trabalhe-conosco">Trabalhe conosco</Link>
        <Link to="/privacidade">Privacidade</Link>
        <Link to="/termos">Termos de uso</Link>
      </nav>
    </footer>
  )
}
