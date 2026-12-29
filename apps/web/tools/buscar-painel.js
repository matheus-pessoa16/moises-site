// Busca, na hora de montar o site, o que foi publicado no painel (pasta painel/, no Sanity).
// Se a busca falhar, a montagem para com erro, e a versão que já está no ar continua lá.
import { createHash } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const VAZIO = { banners: [], albuns: [], frentes: [], festas: null, pecas: null, montagem: null, loja: null, abertura: null }

const ARTE = '"url": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height'
const FOTO = `${ARTE}, crop, hotspot, alt`
const CONSULTA = `{
  "banners": *[_type == "banner" && pausado != true && defined(inicio) && defined(fim)
    && defined(computador.asset) && defined(celular.asset)] | order(inicio desc) {
    "id": _id, inicio, fim, descricao, clique, mensagem, pagina,
    computador { ${ARTE} },
    celular { ${ARTE} }
  },
  "albuns": *[_type == "album" && count(fotos[defined(asset)]) > 0] | order(posicao asc, titulo asc) {
    "id": _id, titulo, frente, video, "fotos": fotos[defined(asset)] { ${ARTE}, titulo }
  },
  "frentes": *[_type == "frente"] { "id": _id, "fotos": fotos[defined(asset)] { ${FOTO} } },
  "festas": *[_id == "festas"][0].festas[count(fotos[defined(asset)]) > 0] {
    "id": _key, nome, lugar, texto, cor, "fotos": fotos[defined(asset)] { ${FOTO}, abreNoCelular }
  },
  "pecas": *[_id == "prateleira"][0].pecas[defined(foto.asset)] { nome, texto, fundo, tamanho, acende, foto { ${FOTO} } },
  "montagem": *[_id == "montagem"][0] { texto, "etapas": etapas[defined(asset)] { ${FOTO}, legenda } },
  "loja": *[_id == "loja"][0] { fachada { ${FOTO} }, porta { ${FOTO} } },
  "abertura": *[_id == "abertura"][0] { cordao, titulo, texto, cracha { ${FOTO} }, palco { ${FOTO} } }
}`

const daAbertura = (nome) => new URL(`../src/assets/abertura/${nome}.webp`, import.meta.url)
const BAIXADAS = new URL('../src/assets/painel/', import.meta.url)

// O Sanity dá a cada imagem o nome do seu próprio conteúdo (sha1): dá para saber se é a original.
const ehOriginal = async (foto, nome) =>
  foto.url.includes(`/${createHash('sha1').update(await readFile(daAbertura(nome))).digest('hex')}-`)

const baixar = async (url, nome) => {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!resposta.ok) throw new Error(`Painel: a foto da abertura respondeu ${resposta.status}`)
  await writeFile(new URL(`${nome}.webp`, BAIXADAS), Buffer.from(await resposta.arrayBuffer()))
}

// A cena 3D não pode ler imagens de outro endereço, então as da abertura vêm para dentro do site.
// As que continuam sendo as originais já estão no projeto.
async function prepararAbertura(abertura) {
  await rm(BAIXADAS, { recursive: true, force: true })
  if (!abertura?.cracha?.url || !abertura?.palco?.url) return null
  await mkdir(BAIXADAS, { recursive: true })
  const { cracha, palco, ...textos } = abertura
  const crachaNovo = !(await ehOriginal(cracha, 'peca-cracha-896'))
  const { left = 0, right = 0, top = 0, bottom = 0 } = palco.crop ?? {}
  const palcoNovo = left + right + top + bottom > 0 || !(await ehOriginal(palco, 'palco-2880'))
  const x = Math.round(palco.largura * left)
  const y = Math.round(palco.altura * top)
  const w = Math.round(palco.largura * (1 - left - right))
  const h = Math.round(palco.altura * (1 - top - bottom))
  await Promise.all([
    crachaNovo && baixar(`${cracha.url}?w=896&h=1400&fit=crop&q=82&fm=webp`, 'peca-cracha-896'),
    ...(palcoNovo ? [1920, 2880].map((l) => baixar(`${palco.url}?rect=${x},${y},${w},${h}&w=${l}&fit=max&q=78&fm=webp`, `palco-${l}`)) : []),
  ])
  const foco = palco.hotspot ?? { x: 0.5, y: 0.5 }
  const dentro = (v) => Math.min(1, Math.max(0, v))
  return {
    ...textos, alt: palco.alt, crachaNovo, palcoNovo, largura: w, altura: h,
    foco: { x: dentro((foco.x - left) / (1 - left - right)), y: dentro((foco.y - top) / (1 - top - bottom)) },
  }
}

export default async function buscarPainel() {
  let painel
  // conteúdo de exemplo, para testar sem o painel
  if (process.env.PAINEL_ARQUIVO) painel = JSON.parse(await readFile(process.env.PAINEL_ARQUIVO, 'utf8'))
  else {
    const { projectId, dataset } = JSON.parse(await readFile(new URL('../../../painel/projeto.json', import.meta.url), 'utf8'))
    if (!projectId) return VAZIO
    const url = `https://${projectId}.api.sanity.io/v2026-01-01/data/query/${dataset}?perspective=published&query=${encodeURIComponent(CONSULTA)}`
    const resposta = await fetch(url, { signal: AbortSignal.timeout(20_000) })
    if (!resposta.ok) throw new Error(`Painel: o Sanity respondeu ${resposta.status}`)
    painel = (await resposta.json()).result
  }
  return { ...VAZIO, ...painel, abertura: await prepararAbertura(painel.abertura) }
}
