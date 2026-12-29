// Conteúdo das seções depois da abertura. As fotos vêm do painel; as daqui são a reserva,
// usada em cada lugar que ainda não tem nada publicado lá.
import { PAINEL, fotoDoPainel } from '@/data/painel'

const ARQUIVOS = import.meta.glob('@/assets/inicio/*.webp', {
  eager: true,
  // nunca embutir no JavaScript: as miniaturas são pequenas e cairiam dentro dele
  query: '?url&no-inline',
  import: 'default',
})
const arquivo = (nome) => ARQUIVOS[`/src/assets/inicio/${nome}.webp`]

// larguras exportadas e proporção de cada foto; `naGaleria` é o id da mesma foto em data/albums.js
const foto = (nome, larguras, altura, alt, naGaleria) => ({
  src: arquivo(`${nome}-${larguras[0]}`),
  srcSet: larguras.map((l) => `${arquivo(`${nome}-${l}`)} ${l}w`).join(', '),
  width: larguras[0],
  height: altura,
  alt,
  naGaleria,
  leve: arquivo(`${nome}-${larguras.at(-1)}`),
})

// As 8 cores do símbolo. `braco` é o braço do desenho e `cor`, a cor dele.
// `fundo` é essa cor ajustada para o texto em `tinta` passar de 7:1 de contraste.
const FRENTES_DAQUI = [
  {
    id: 'fachadas', braco: 'azul', nome: 'Fachadas', cor: '#3563e8', fundo: '#1f49c6', tinta: '#ffffff',
    frase: 'A primeira coisa que o cliente vê, de dia e de noite',
    itens: ['Fachada em ACM', 'Toldo com a sua marca', 'Projeto sob medida', 'Instalação'],
    fotos: [
      foto('fachada-chico', [1100, 640], 1445, 'Fachada vermelha da conveniência Seu Chico, iluminada à noite', 'fachadas_02'),
      foto('fachada-soberana', [1280, 720], 720, 'Panificadora Soberana com testeira e toldos personalizados', 'toldos_02'),
    ],
  },
  {
    id: 'letreiros', braco: 'ciano', nome: 'Letreiros', cor: '#00aedd', fundo: '#2cc0ec', tinta: '#01154a',
    frase: 'Letra com relevo e luz, para ser lida do outro lado da rua',
    itens: ['Letreiro em LED', 'Neon LED', 'Letra em relevo', 'Sinalização interna e externa'],
    fotos: [
      foto('letreiro-riacho', [739], 1144, 'Letreiro iluminado de Riacho de Santana com uma sanfona ao lado'),
      foto('letreiro-novofio', [1600, 800], 1067, 'Letreiro branco aceso da clínica capilar Novo Fio'),
    ],
  },
  {
    id: 'grafica', braco: 'verde', nome: 'Gráfica rápida', cor: '#00b63a', fundo: '#22c95a', tinta: '#01154a',
    frase: 'Do cartão à pulseira do evento',
    itens: ['Impressos', 'Crachás', 'Pulseiras numeradas', 'Material corporativo'],
    fotos: [
      foto('grafica-leque', [1100, 640], 1467, 'Leques impressos da Moisés Nunes na mão', 'grafica-rapida_01'),
      foto('grafica-pulseira', [960, 640], 1280, 'Folhas de pulseiras cor-de-rosa numeradas', 'grafica-rapida_03'),
    ],
  },
  {
    id: 'brindes', braco: 'amarelo', nome: 'Brindes', cor: '#ffc800', fundo: '#ffc800', tinta: '#01154a',
    frase: 'A sua marca na mesa, na bolsa e na mão do cliente',
    itens: ['Agendas', 'Canecas', 'Eco bags', 'Calendários, blocos e necessaires'],
    fotos: [
      foto('brinde-arena', [960, 640], 1280, 'Agenda da Arena Sport Beer com acabamento holográfico', 'brindes_05'),
      foto('brinde-ecobag', [960, 640], 1280, 'Eco bag de algodão cru com estampa da Unibrisa', 'brindes_06'),
    ],
  },
  {
    id: 'fardamentos', braco: 'laranja', nome: 'Fardamentos', cor: '#ff8a1a', fundo: '#ff9430', tinta: '#01154a',
    frase: 'A equipe, o bloco e a escola com a mesma cara',
    itens: ['Uniforme de empresa', 'Abadá', 'Camisa de evento', 'Bordado e estampa'],
    fotos: [
      foto('farda-polo', [1100, 640], 1467, 'Camisa polo laranja bordada do Universidade Colégio e Curso', 'fardamentos_01'),
      foto('farda-bloco', [1100, 640], 1467, 'Abadás azuis do Bloco Só Computa', 'fardamentos_03'),
    ],
  },
  {
    id: 'eventos', braco: 'vermelho', nome: 'Eventos', cor: '#ff3b48', fundo: '#a81026', tinta: '#ffffff',
    frase: 'Cenografia que recebe o público e aguenta a festa',
    itens: ['Pórtico', 'Palco e camarote', 'Ponto de venda', 'Stand'],
    fotos: [
      foto('evento-igrejinha', [976, 640], 1090, 'Igrejinha e cadeia cenográficas iluminadas no São João de Riacho de Santana'),
      foto('evento-portico', [1600, 800], 1067, 'Pórtico de entrada da Finecap 2025 à noite'),
    ],
  },
  {
    id: '3d', braco: 'magenta', nome: '3D e laser', cor: '#da44ca', fundo: '#9a1f8e', tinta: '#ffffff',
    frase: 'Peças que não existem na prateleira de ninguém',
    itens: ['Troféus e medalhas', 'Maquetes e mascotes', 'Corte em acrílico e MDF', 'Caixas e placas'],
    fotos: [
      foto('lab-maquete', [1100, 640], 1467, 'Maquete dourada de um casarão ao lado de um obelisco, em impressão 3D', 'impressao-3d_01'),
      foto('lab-caixa', [960, 640], 1280, 'Caixa de MDF branco com encaixes cortados a laser', 'corte-laser_02'),
    ],
  },
  {
    id: 'adesivacao', braco: 'grafite', nome: 'Adesivação', cor: '#6b6b6b', fundo: '#4d4f55', tinta: '#ffffff',
    frase: 'Carro, parede e vitrine trabalhando para a marca',
    itens: ['Frotas de empresa', 'Veículos públicos', 'Consultórios e lojas', 'Vitrines'],
    fotos: [
      foto('adesivo-ambulancia', [1280, 720], 958, 'Ambulância de Francisco Dantas adesivada em verde e azul', 'frotas_01'),
      foto('adesivo-consultorio', [1600, 800], 720, 'Consultório de dentista com parede adesivada', 'adesivacao_01'),
    ],
  },
]

export const FRENTES = FRENTES_DAQUI.map((f) => {
  const fotos = PAINEL.frentes.find((x) => x.id === `frente-${f.id}`)?.fotos
  return fotos?.length === 2 ? { ...f, fotos: fotos.map(fotoDoPainel) } : f
})

// `mini` é a miniatura usada para trocar a foto do cartão
const festa = (nome, larguras, altura, alt) => ({ ...foto(nome, larguras, altura, alt), mini: arquivo(`mini-${nome}`) })

const FESTAS_DAQUI = [
  {
    id: 'finecap',
    nome: 'Finecap',
    lugar: 'Pau dos Ferros, 2024 e 2025',
    cor: '#da44ca',
    texto: 'Pórtico, palco, camarotes, pontos de venda e a Área PCD',
    // o letreiro é largo demais para a tela em pé, que abre com o pórtico
    abreEmPe: 1,
    fotos: [
      festa('finecap-letreiro', [2200, 1100], 1467, 'Letreiro aceso “Viva a maior Finecap” sobre o palco, à noite'),
      festa('evento-portico', [1600, 800], 1067, 'Pórtico de entrada da Finecap 2025 à noite'),
      festa('finecap-coracoes', [1100, 640], 1650, 'Torre do palco com corações de luz e o público embaixo'),
      festa('finecap-pcd', [1600, 800], 1067, 'Painel iluminado da Área PCD da Finecap 2025'),
    ],
  },
  {
    id: 'riacho',
    nome: 'São João',
    lugar: 'Riacho de Santana',
    cor: '#ff8a1a',
    texto: 'Uma fogueira que não apaga, sanfona gigante e a praça inteira vestida',
    fotos: [
      // no celular, o corte vai para o letreiro à direita do palco
      { ...festa('sj-portal', [1600, 800], 900, 'Palco do São João de Riacho de Santana com bandeirinhas e contorno de luz'), corte: '82%' },
      festa('sj-praca', [994, 640], 1600, 'Praça de Riacho de Santana vista de cima, com bandeirinhas e o palco'),
      festa('sj-fogueira', [963, 640], 1600, 'Fogueira cenográfica com chamas vermelhas e amarelas iluminadas'),
      festa('sj-sanfona', [739], 1162, 'Sanfona gigante com contorno de luz'),
      festa('sj-carneirinho', [962, 640], 1600, 'São João menino com o carneirinho, iluminado por trás'),
    ],
  },
  {
    id: 'natal',
    nome: 'Natal na\u00a0Serra',
    lugar: 'Portalegre',
    cor: '#00aedd',
    texto: 'O casarão virou casa de doce, e a rua ganhou trenó',
    fotos: [
      festa('natal-casarao', [1600, 800], 1200, 'Casarão decorado com doces e biscoitos iluminados'),
      festa('natal-palco', [1600, 800], 1200, 'Palco em forma de casinha de Natal com presentes'),
      festa('natal-rua', [1599, 800], 899, 'Rua com casinhas de luz e um trenó iluminado no alto'),
    ],
  },
]

export const FESTAS = PAINEL.festas?.length
  ? PAINEL.festas.map((f) => ({
    ...f,
    abreEmPe: Math.max(0, f.fotos.findIndex((x) => x.abreNoCelular)),
    fotos: f.fotos.map((x) => {
      const pronta = fotoDoPainel(x)
      return { ...pronta, corte: pronta.foco?.[0] }
    }),
  }))
  : FESTAS_DAQUI

const recorte = (nome, width, height, alt) => ({ src: arquivo(`peca-${nome}`), width, height, alt })

const ESTANTE_DAQUI = [
  { nome: 'Mascote', texto: 'Em impressão 3D, com base', tamanho: 1, fundo: '#f2a900', tinta: '#01154a', ...recorte('mascote', 789, 1014, 'Urubu musculoso de uniforme rubro-negro em impressão 3D') },
  { nome: 'Troféus', texto: 'Rainha da Vila 2024, em acrílico', tamanho: 0.86, fundo: '#3b1670', tinta: '#ffffff', ...recorte('rainha', 856, 825, 'Dois troféus de acrílico Rainha da Vila, um rosa e um amarelo') },
  { nome: 'Comenda', texto: 'Câmara Municipal de Pau dos Ferros, 2026', tamanho: 0.94, fundo: '#0c4a38', tinta: '#ffffff', ...recorte('comenda', 989, 1100, 'Busto dourado sobre base preta com placa') },
  { nome: 'Luminoso', texto: 'Para avisar que o estúdio está gravando', tamanho: 0.62, fundo: '#0a0f24', tinta: '#ffffff', luz: '#ff2a2a', ...recorte('noar', 699, 400, 'Caixa preta com o aviso “No ar” aceso em vermelho') },
]

const FUNDOS = {
  amarelo: ['#f2a900', '#01154a'], roxo: ['#3b1670', '#ffffff'], verde: ['#0c4a38', '#ffffff'],
  azul: ['#1f49c6', '#ffffff'], vinho: ['#7d0f22', '#ffffff'], preto: ['#0a0f24', '#ffffff'],
}
export const ESTANTE = PAINEL.pecas?.length
  ? PAINEL.pecas.map(({ foto: f, fundo, acende, ...p }) => {
    const [cor, tinta] = FUNDOS[fundo] ?? FUNDOS.amarelo
    return { ...fotoDoPainel(f), ...p, fundo: cor, tinta, luz: acende ? '#ff2a2a' : undefined }
  })
  : ESTANTE_DAQUI

export const LOJA = PAINEL.loja?.fachada?.url ? fotoDoPainel(PAINEL.loja.fachada) : foto('loja', [1600, 800], 1200, 'Fachada azul da loja Moisés Nunes Comunicação Visual, com o letreiro em relevo aceso')

const MONTAGEM_DAQUI = [
  { legenda: 'No chão, a arte vira estrutura', ...foto('montagem-chao', [1080, 640], 712, 'Equipe de capacete erguendo um painel magenta do chão') },
  { legenda: 'No alto, cada pedaço no seu lugar', ...foto('montagem-altura', [1080, 640], 712, 'Montador com cinto de segurança dentro da estrutura do palco') },
  { legenda: 'De dia, o palco pronto', ...foto('montagem-pronto', [1600, 800], 1200, 'Palco magenta da Finecap 2024 montado na praça vazia') },
  { legenda: 'De noite, é da cidade', ...foto('montagem-festa', [2200, 1100], 1467, 'O mesmo palco à noite, com fogos e a praça lotada') },
]

const etapas = PAINEL.montagem?.etapas
export const MONTAGEM = etapas?.length ? etapas.map((e) => ({ ...fotoDoPainel(e), legenda: e.legenda })) : MONTAGEM_DAQUI
export const MONTAGEM_TEXTO = PAINEL.montagem?.texto || 'O palco da Finecap 2024, da primeira peça ao primeiro show'
