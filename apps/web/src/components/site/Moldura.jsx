import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Rodape from '@/components/prototipo/secoes/Rodape'
import Topo from './Topo'
import { irAte, irPara } from './irPara'
import useMedidas from './useMedidas'
import '@/components/prototipo/abertura.css'
import '@/components/prototipo/secoes/secoes.css'
import './paginas.css'

// Topo e rodapé comuns a Serviços, Galeria, Sobre e Contato.
export default function Moldura({ children }) {
  const pagina = useRef(null)
  const { hash, key } = useLocation()
  useMedidas(pagina)

  // quem chega por um link como /contato#pedido vai direto ao trecho
  useEffect(() => {
    if (hash) irAte(document.getElementById(hash.slice(1)))
  }, [hash, key])

  return (
    <div ref={pagina} className="ab pg">
      <a href="#conteudo" className="pg-pular" onClick={irPara}>Pular para o conteúdo</a>
      <Topo />
      <main id="conteudo" tabIndex={-1}>{children}</main>
      <Rodape />
    </div>
  )
}
