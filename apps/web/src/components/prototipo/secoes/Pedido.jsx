import React, { useState } from 'react'
import { Calendar, ChevronDown, MapPin, MessageCircle, Ruler, User } from 'lucide-react'
import { WhatsAppLink } from '@/components/WhatsAppLink'
import Simbolo from '../Simbolo'
import { FRENTES } from './conteudo'

const CAMPOS = [
  { id: 'nome', rotulo: 'Seu nome', dica: 'Ex.: Maria, da Loja Centro', Icone: User, completa: 'name' },
  { id: 'medida', rotulo: 'Tamanho ou quantidade', dica: 'Ex.: 4 m de largura, 50 camisas', Icone: Ruler },
  { id: 'data', rotulo: 'Para quando', dica: 'Ex.: até 20 de março', Icone: Calendar },
  { id: 'cidade', rotulo: 'Cidade', dica: 'Ex.: Pau dos Ferros', Icone: MapPin },
]

function montarMensagem(frente, dados) {
  const linhas = [
    frente && `Serviço: ${frente.nome}`,
    ...['medida', 'cidade', 'data'].map((id) => CAMPOS.find((c) => c.id === id)).map((c) => dados[c.id]?.trim() && `${c.rotulo}: ${dados[c.id].trim()}`),
    dados.ideia?.trim() && `A ideia: ${dados.ideia.trim()}`,
  ].filter(Boolean)
  const nome = dados.nome?.trim()
  return [`Olá! ${nome ? `Sou ${nome} e quero` : 'Quero'} pedir um orçamento.`, ...linhas].join('\n')
}

// O site não envia nem guarda nada: monta a mensagem, e quem envia é a pessoa, no WhatsApp.
export default function Pedido({ escolhida, aoEscolher }) {
  const [dados, setDados] = useState({})
  const frente = FRENTES.find((f) => f.id === escolhida)
  const mudar = (ev) => setDados((d) => ({ ...d, [ev.target.name]: ev.target.value }))
  const mensagem = montarMensagem(frente, dados)

  return (
    <section
      id="pedido" className="se pe" tabIndex={-1} aria-labelledby="pe-titulo"
      style={frente && { '--cor': frente.cor }}
    >
      <Simbolo cor={frente?.braco} className="pe-simbolo" />
      <div className="se-cabeca pe-cabeca">
        <h2 id="pe-titulo">Qual é o tamanho da sua ideia?</h2>
        <p>Preencha o que souber e veja a mensagem pronta para o seu WhatsApp</p>
      </div>
      <form className="se-quadro pe-form" onSubmit={(ev) => ev.preventDefault()}>
        <label className="pe-largo">
          Frente de trabalho
          <span className="pe-caixa">
            <select name="frente" value={escolhida} onChange={(ev) => aoEscolher(ev.target.value)}>
              <option value="">Escolha o serviço</option>
              {FRENTES.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
            </select>
            <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className="pe-seta" />
          </span>
        </label>
        {CAMPOS.map(({ id, rotulo, dica, Icone, completa }) => (
          <label key={id}>
            {rotulo}
            <span className="pe-caixa pe-com-icone">
              <Icone size={18} strokeWidth={1.75} aria-hidden="true" />
              <input
                name={id} value={dados[id] || ''} onChange={mudar} maxLength={120}
                placeholder={dica} autoComplete={completa || 'off'}
              />
            </span>
          </label>
        ))}
        <label className="pe-largo">
          Conte a ideia
          <textarea name="ideia" rows={3} maxLength={600} value={dados.ideia || ''} onChange={mudar} />
        </label>
      </form>
      <div className="se-quadro pe-ficha">
        <h3><MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />Prévia da mensagem</h3>
        <p className="pe-mensagem">{mensagem}</p>
        <WhatsAppLink message={mensagem} className="pe-enviar">
          <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
          Abrir no WhatsApp
        </WhatsAppLink>
        <p className="pe-nota">Nada fica guardado no site. Você confere e envia pelo seu WhatsApp, e pode mandar fotos por lá.</p>
      </div>
    </section>
  )
}
