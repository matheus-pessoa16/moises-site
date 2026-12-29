import React, { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet'
import { Menu, X } from 'lucide-react'
import AberturaCena from '@/components/prototipo/AberturaCena'
import { SIMBOLO } from '@/components/prototipo/pecas'
import Banner from '@/components/site/Banner'
import { bannerDoDia } from '@/components/site/bannerDoDia'
import Frentes from '@/components/prototipo/secoes/Frentes'
import Eventos from '@/components/prototipo/secoes/Eventos'
import Estante from '@/components/prototipo/secoes/Estante'
import Montagem from '@/components/prototipo/secoes/Montagem'
import Pedido from '@/components/prototipo/secoes/Pedido'
import { irPara } from '@/components/site/irPara'
import { PAINEL } from '@/data/painel'
import useMedidas from '@/components/site/useMedidas'
import Rodape from '@/components/prototipo/secoes/Rodape'
import '@/components/prototipo/abertura.css'
import '@/components/prototipo/secoes/secoes.css'

const SECOES = [['#depois', 'Serviços'], ['#eventos', 'Eventos'], ['#montagem', 'Quem faz']]

export default function HomePage() {
  const [banner, setBanner] = useState(() => bannerDoDia(PAINEL.banners))
  // o que vem logo depois da abertura: a campanha, quando há uma, ou os serviços
  const seguinte = banner ? 'campanha' : 'depois'
  const [escolhida, setEscolhida] = useState('')
  // O topo muda com o trecho: menu no início e nas seções, "pular" na travessia.
  const [trecho, setTrecho] = useState('inicio')
  useEffect(() => {
    const inicio = document.getElementById('inicio')
    const depois = document.getElementById(seguinte)
    const ver = () => {
      const linha = window.innerHeight * 0.28
      setTrecho(depois.getBoundingClientRect().top < linha ? 'depois'
        : inicio.getBoundingClientRect().bottom > linha ? 'inicio' : 'travessia')
    }
    const io = new IntersectionObserver(ver, { rootMargin: '0px 0px -72% 0px' })
    io.observe(inicio)
    io.observe(depois)
    return () => io.disconnect()
  }, [seguinte])
  const passou = trecho === 'depois'

  const pagina = useRef(null)
  useMedidas(pagina)

  const [menu, setMenu] = useState(false)
  const irDoMenu = (ev) => {
    setMenu(false)
    irPara(ev)
  }

  const pedir = (ev, frente) => {
    setEscolhida(frente)
    irPara(ev)
  }

  return (
    <div ref={pagina} className="ab">
      <Helmet>
        <title>Moisés Nunes Comunicação Visual | Do crachá ao palco</title>
        <meta name="description" content="Fachadas, letreiros, gráfica rápida, brindes, fardamentos, adesivação, 3D e laser e cenografia de eventos em Pau dos Ferros, RN. Peça seu orçamento." />
      </Helmet>

      <header className={passou ? 'ab-topo ab-topo-cheio' : 'ab-topo'}>
        <a href="/" className="ab-marca">
          <img src={SIMBOLO} alt="" width="40" height="40" />
          <span>Moisés Nunes</span>
        </a>
        {trecho !== 'travessia' && (
          <nav className="ab-menu" aria-label="Seções">
            {SECOES.map(([href, nome]) => <a key={href} href={href} onClick={irPara}>{nome}</a>)}
          </nav>
        )}
        {!passou && (
          <a href={`#${seguinte}`} className={trecho === 'inicio' ? 'ab-pular ab-pular-celular' : 'ab-pular'} onClick={irPara}>Pular abertura</a>
        )}
        <a href="#pedido" className="ab-botao" onClick={irDoMenu}>Pedir orçamento</a>
        {/* no celular, o menu aparece quando a abertura acaba */}
        {passou && (
          <div className="ab-gaveta" onKeyDown={(ev) => { if (ev.key === 'Escape') { setMenu(false); ev.currentTarget.firstChild.focus() } }}>
            <button type="button" aria-expanded={menu} aria-controls="ab-gaveta" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu(!menu)}>
              {menu ? <X size={24} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.75} aria-hidden="true" />}
            </button>
            <nav id="ab-gaveta" aria-label="Seções" hidden={!menu}>
              {SECOES.map(([href, nome]) => <a key={href} href={href} onClick={irDoMenu}>{nome}</a>)}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* marca o topo da página: enquanto está à vista, o menu aparece */}
        <div id="inicio" className="ab-marco" aria-hidden="true" />
        <AberturaCena seguinte={seguinte} aoIr={irPara} />
        {banner && <Banner banner={banner} aoFalhar={() => setBanner(null)} />}
        <Frentes aoPedir={pedir} />
        <Eventos aoPedir={pedir} />
        <Estante aoPedir={pedir} />
        <Montagem />
        <Pedido escolhida={escolhida} aoEscolher={setEscolhida} />
      </main>
      <Rodape />
    </div>
  )
}
