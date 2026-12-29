// Busca, na hora de montar o site, o que foi publicado no painel (pasta painel/, no Sanity).
// Se a busca falhar, a montagem para com erro, e a versão que já está no ar continua lá.
import { readFile } from 'node:fs/promises'

const VAZIO = { banners: [] }

const ARTE = '"url": asset->url, "largura": asset->metadata.dimensions.width, "altura": asset->metadata.dimensions.height'
const CONSULTA = `{
  "banners": *[_type == "banner" && !(_id in path("drafts.**")) && pausado != true && defined(inicio) && defined(fim)
    && defined(computador.asset) && defined(celular.asset)] | order(inicio desc) {
    "id": _id, inicio, fim, descricao, clique, mensagem, pagina,
    computador { ${ARTE} },
    celular { ${ARTE} }
  }
}`

export default async function buscarPainel() {
  // conteúdo de exemplo, para testar sem o painel
  if (process.env.PAINEL_ARQUIVO) return { ...VAZIO, ...JSON.parse(await readFile(process.env.PAINEL_ARQUIVO, 'utf8')) }

  const { projectId, dataset } = JSON.parse(await readFile(new URL('../../../painel/projeto.json', import.meta.url), 'utf8'))
  if (!projectId) return VAZIO

  const url = `https://${projectId}.api.sanity.io/v2026-01-01/data/query/${dataset}?query=${encodeURIComponent(CONSULTA)}`
  const resposta = await fetch(url, { signal: AbortSignal.timeout(20_000) })
  if (!resposta.ok) throw new Error(`Painel: o Sanity respondeu ${resposta.status}`)
  return { ...VAZIO, ...(await resposta.json()).result }
}
