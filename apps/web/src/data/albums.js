// Os álbuns da galeria. Eles vêm do painel; os daqui são a reserva, para quando não há nenhum publicado lá.
import { PAINEL, fotoDoPainel } from './painel'

const ARQUIVOS = import.meta.glob('@/assets/galeria/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const arquivo = (nome) => ARQUIVOS[`/src/assets/galeria/${nome}.webp`]

const foto = (nome, title, width, height, menor) => ({
  id: nome,
  type: 'image',
  title,
  url: arquivo(nome),
  leve: arquivo(`${nome}-p`),
  srcSet: `${arquivo(`${nome}-p`)} ${menor}w, ${arquivo(nome)} ${width}w`,
  width,
  height,
})

// `frente` é o id da frente de trabalho em components/prototipo/secoes/conteudo.js
const DAQUI = [
  {
    id: 'finecap-2024',
    frente: 'eventos',
    title: 'Finecap 2024',
    capa: 1,
    media: [
      foto('finecap-2024_01', 'Pórtico branco de entrada', 1800, 1200, 900),
      foto('finecap-2024_02', 'Palco com chamas e a praça lotada', 1800, 1200, 900),
      foto('finecap-2024_03', 'Fogos no palco', 1800, 1200, 900),
      foto('finecap-2024_04', 'Pontos de venda', 1800, 1200, 900),
      foto('finecap-2024_05', 'Palco montado, de dia', 1800, 1200, 900),
      foto('finecap-2024_06', 'Copo ecológico', 1161, 1500, 464),
      foto('finecap-2024_07', '“Sem comparação” no alto do palco', 1000, 1500, 400),
      foto('finecap-2024_08', 'Palco visto da praça vazia', 1800, 1350, 800),
      foto('finecap-2024_09', 'Área PCD', 1800, 1350, 800),
      foto('finecap-2024_10', 'Montagem no alto da estrutura', 1080, 712, 910),
      foto('finecap-2024_11', 'Painel erguido pela equipe', 1080, 712, 910),
      { id: 'finecap-video', type: 'google-drive-video', driveFileId: '1MQchokMrnCJDhla1fOWiZeRVDS0Xneoo', title: 'Vídeo da Finecap 2024', cartaz: arquivo('finecap-2024_03-p'), width: 900, height: 600 },
    ],
  },
  {
    id: 'natal-na-serra',
    frente: 'eventos',
    title: 'Natal na Serra, Portalegre',
    capa: 6,
    media: [
      foto('natal-na-serra_01', 'Casa do Papai Noel', 1600, 1200, 800),
      foto('natal-na-serra_02', 'Letreiro Feliz Natal', 1599, 899, 1067),
      foto('natal-na-serra_03', 'Painel do presépio', 1280, 720, 1067),
      foto('natal-na-serra_04', 'Casarões contornados de luz', 1599, 899, 1067),
      foto('natal-na-serra_05', 'Pórtico do Papai Noel e da Mamãe Noel', 1599, 899, 1067),
      foto('natal-na-serra_06', 'Fábrica do Papai Noel', 1600, 899, 1068),
      foto('natal-na-serra_07', 'Casarão de biscoito e doces', 1600, 1200, 800),
      foto('natal-na-serra_08', 'Vila de Natal iluminada', 1600, 1200, 800),
      foto('natal-na-serra_09', 'Palco em forma de casinha', 1600, 1200, 800),
      foto('natal-na-serra_10', 'Letreiro de Portalegre', 1600, 1200, 800),
    ],
  },
  {
    id: 'sj-riacho',
    frente: 'eventos',
    title: 'São João, Riacho de Santana',
    media: [
      foto('sj-riacho_01', 'Palco com bandeirinhas', 1672, 941, 1066),
      foto('sj-riacho_02', 'Palco visto de frente', 1707, 921, 1100),
      foto('sj-riacho_03', 'Marca do São João', 739, 1217, 364),
      foto('sj-riacho_04', 'Palco durante o show', 1138, 1500, 455),
      foto('sj-riacho_05', 'Fogueira cenográfica acesa', 739, 1237, 358),
      foto('sj-riacho_06', 'Letreiro da cidade', 739, 1144, 388),
      foto('sj-riacho_07', 'Sanfona gigante', 739, 1162, 382),
      foto('sj-riacho_08', 'Lampião no pórtico', 739, 1132, 392),
      foto('sj-riacho_09', 'Fogueira à noite', 903, 1500, 361),
      foto('sj-riacho_10', 'São João menino e o carneirinho', 902, 1500, 361),
      foto('sj-riacho_11', 'Entrada com o São João menino', 887, 1500, 355),
      foto('sj-riacho_12', 'Fogueira de dia', 907, 1500, 363),
      foto('sj-riacho_13', 'Praça vista de cima', 932, 1500, 373),
      foto('sj-riacho_14', 'Igrejinha cenográfica', 915, 1500, 366),
      foto('sj-riacho_15', 'Lateral do palco', 891, 1500, 356),
    ],
  },
  {
    id: 'fachadas',
    frente: 'fachadas',
    title: 'Fachadas',
    capa: 1,
    media: [
      foto('fachadas_01', 'Nossa loja, em Pau dos Ferros', 1600, 1200, 800),
      foto('fachadas_02', 'Conveniência Seu Chico', 1142, 1500, 457),
    ],
  },
  {
    id: 'toldos',
    frente: 'fachadas',
    title: 'Toldos',
    media: [
      foto('toldos_01', 'Toldo da Clinótica', 1500, 1500, 600),
      foto('toldos_02', 'Toldos da Panificadora Soberana', 1280, 720, 1067),
    ],
  },
  {
    id: 'led-projetos',
    frente: 'letreiros',
    title: 'Neon LED',
    media: [
      foto('led-projetos_01', 'Frase em neon verde', 1080, 1350, 480),
      foto('led-projetos_02', 'Neon em parede rosa', 1080, 1350, 480),
    ],
  },
  {
    id: 'impressao-3d',
    frente: '3d',
    title: 'Impressão 3D',
    media: [
      foto('impressao-3d_01', 'Maquete de casarão e obelisco', 1125, 1500, 450),
      foto('impressao-3d_02', 'Troféu dos JEPs', 720, 1280, 337),
      foto('impressao-3d_03', 'Mascote rubro-negro', 960, 1280, 450),
      foto('impressao-3d_04', 'Troféu de quimono', 1125, 1500, 450),
      foto('impressao-3d_05', 'Busto dourado de perfil', 1000, 1500, 400),
      foto('impressao-3d_06', 'Busto dourado com placa', 1000, 1500, 400),
      foto('impressao-3d_07', 'Luminoso “No ar”', 960, 1280, 450),
      foto('impressao-3d_08', 'Chaveiro', 960, 1280, 450),
      foto('impressao-3d_09', 'Sagrada Família', 960, 1280, 450),
    ],
  },
  {
    id: 'corte-laser',
    frente: '3d',
    title: 'Corte a laser',
    media: [
      foto('corte-laser_01', 'Troféus Rainha da Vila, em acrílico', 960, 1280, 450),
      foto('corte-laser_02', 'Caixa de MDF com encaixe', 960, 1280, 450),
    ],
  },
  {
    id: 'fardamentos',
    frente: 'fardamentos',
    title: 'Fardamentos',
    media: [
      foto('fardamentos_01', 'Polo do Universidade Colégio e Curso', 1125, 1500, 450),
      foto('fardamentos_02', 'Camisa de equipe para a SIPAT', 600, 400, 600),
      foto('fardamentos_03', 'Abadá do Bloco Só Computa', 1125, 1500, 450),
      foto('fardamentos_04', 'Polo bordada, de perto', 1125, 1500, 450),
      foto('fardamentos_05', 'Camisa da Festa das Mães', 960, 1280, 450),
      foto('fardamentos_06', 'Camisa preta do Bloco Só Computa', 1125, 1500, 450),
    ],
  },
  {
    id: 'brindes',
    frente: 'brindes',
    title: 'Brindes',
    media: [
      foto('brindes_01', 'Caderno com elástico', 960, 1280, 450),
      foto('brindes_02', 'Caneca', 1125, 1500, 450),
      foto('brindes_03', 'Agenda com nome', 960, 1280, 450),
      foto('brindes_04', 'Agenda azul e dourada', 960, 1280, 450),
      foto('brindes_05', 'Agenda da Arena Sport Beer', 960, 1280, 450),
      foto('brindes_06', 'Eco bag de algodão cru', 960, 1280, 450),
      foto('brindes_07', 'Bloquinhos de formatura', 1125, 1500, 450),
      foto('brindes_08', 'Calendário de geladeira', 960, 1280, 450),
      foto('brindes_09', 'Necessaire do ABC', 960, 1280, 450),
      foto('brindes_10', 'Necessaire do ABC, de cima', 960, 1280, 450),
    ],
  },
  {
    id: 'grafica-rapida',
    frente: 'grafica',
    title: 'Gráfica rápida',
    media: [
      foto('grafica-rapida_01', 'Leques impressos', 1125, 1500, 450),
      foto('grafica-rapida_02', 'Crachás com cordão', 960, 1280, 450),
      foto('grafica-rapida_03', 'Pulseiras numeradas', 960, 1280, 450),
    ],
  },
  {
    id: 'adesivacao',
    frente: 'adesivacao',
    title: 'Adesivação de ambientes',
    media: [
      foto('adesivacao_01', 'Parede de consultório odontológico', 1600, 720, 1100),
      foto('adesivacao_02', 'Porta de vidro adesivada', 1280, 720, 1067),
    ],
  },
  {
    id: 'frotas',
    frente: 'adesivacao',
    title: 'Frotas',
    media: [
      foto('frotas_01', 'Ambulância de Francisco Dantas', 1280, 958, 802),
      foto('frotas_02', 'Caminhonete da Sertão, na porta da loja', 1280, 960, 800),
    ],
  },
]

const doPainel = ({ id, titulo, frente, video, fotos }) => {
  const imagens = fotos
    .filter((f, n) => fotos.findIndex((x) => x.url === f.url) === n) // a mesma foto enviada duas vezes
    .map((f) => {
      const { src, ...pronta } = fotoDoPainel(f)
      return { ...pronta, type: 'image', title: f.titulo || titulo, url: src }
    })
  const driveFileId = video?.match(/(?:\/d\/|id=)([\w-]+)/)?.[1]
  const { leve, width, height } = imagens[0]
  if (driveFileId) imagens.push({ id: `${id}-video`, type: 'google-drive-video', driveFileId, title: `Vídeo: ${titulo}`, cartaz: leve, width, height })
  return { id, frente, title: titulo, media: imagens }
}
export const albums = PAINEL.albuns.length ? PAINEL.albuns.map(doPainel) : DAQUI

// a foto do fim da página Contato
const porta = DAQUI.find((a) => a.id === 'frotas').media[1]
export const PORTA = PAINEL.loja?.porta?.url
  ? fotoDoPainel(PAINEL.loja.porta)
  : { ...porta, src: porta.url, alt: 'Caminhonete adesivada na porta da loja Moisés Nunes' }

// endereços antigos da galeria, de quando cada álbum era uma categoria
export const CATEGORIAS_ANTIGAS = {
  finecap: 'eventos', natal_na_serra: 'eventos', sj_riacho: 'eventos', led: 'letreiros', impressao: '3d', laser: '3d',
  toldo: 'fachadas', fachada: 'fachadas', brinde: 'brindes', grafica_rapida: 'grafica', frota: 'adesivacao',
}
