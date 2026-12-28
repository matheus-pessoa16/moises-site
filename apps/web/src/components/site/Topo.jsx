import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { SIMBOLO } from '@/components/prototipo/pecas'

const PAGINAS = [['/servicos', 'Serviços'], ['/galeria', 'Galeria'], ['/sobre', 'Sobre'], ['/contato', 'Contato']]

// O topo das páginas internas. A página inicial tem o dela, com as seções.
export default function Topo() {
  const [menu, setMenu] = useState(false)
  const fechar = () => setMenu(false)
  const links = PAGINAS.map(([para, nome]) => <NavLink key={para} to={para} onClick={fechar}>{nome}</NavLink>)

  return (
    <header className="ab-topo ab-topo-cheio">
      <Link to="/" className="ab-marca" aria-label="Moisés Nunes, página inicial">
        <img src={SIMBOLO} alt="" width="40" height="40" />
        <span>Moisés Nunes</span>
      </Link>
      <nav className="ab-menu" aria-label="Páginas">{links}</nav>
      <Link to="/contato#pedido" className="ab-botao" onClick={fechar}>Pedir orçamento</Link>
      <div className="ab-gaveta" onKeyDown={(ev) => { if (ev.key === 'Escape') { fechar(); ev.currentTarget.firstChild.focus() } }}>
        <button type="button" aria-expanded={menu} aria-controls="pg-gaveta" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu(!menu)}>
          {menu ? <X size={24} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.75} aria-hidden="true" />}
        </button>
        <nav id="pg-gaveta" aria-label="Páginas" hidden={!menu}>{links}</nav>
      </div>
    </header>
  )
}
