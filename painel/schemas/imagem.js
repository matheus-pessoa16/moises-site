import { defineField } from 'sanity'

const ACEITA = 'image/jpeg,image/png,image/webp'

// O tamanho vem escrito no próprio identificador da imagem: image-abc-2400x900-jpg
export const medidas = (imagem) => {
  const m = imagem?.asset?._ref?.match(/-(\d+)x(\d+)-/)
  return m && { largura: Number(m[1]), altura: Number(m[2]) }
}

const larguraMinima = (minimo) => (imagem) => {
  const m = medidas(imagem)
  return !m || m.largura >= minimo || `A foto tem ${m.largura} px de largura. Envie com pelo menos ${minimo} px para não ficar borrada.`
}

export const formato = ({ de, ate, ideal }) => (imagem) => {
  const m = medidas(imagem)
  const forma = m && m.largura / m.altura
  return !m || (forma >= de && forma <= ate) || `A foto tem ${m.largura} × ${m.altura} px e não encaixa aqui. Use ${ideal}.`
}

export const semFundo = async (imagem, contexto) => {
  const ref = imagem?.asset?._ref
  if (!ref) return true
  const opaca = await contexto.getClient({ apiVersion: '2026-01-01' }).fetch('*[_id == $ref][0].metadata.isOpaque', { ref })
  return opaca !== true || 'A foto tem fundo. Envie a peça recortada, em PNG com fundo transparente.'
}

const alt = defineField({
  name: 'alt',
  title: 'O que aparece na foto',
  description: 'Uma frase curta. É o que lê quem não enxerga a imagem.',
  type: 'string',
  validation: (r) => r.required().error('Diga o que aparece na foto'),
})

// Uma foto do site, com o ponto que nunca pode ser cortado e a descrição.
export const foto = ({ name = 'foto', title, description, fieldset, minimo = 900, regras = [], campos = [], recorte = true }) => ({
  name,
  title,
  description,
  fieldset,
  type: 'image',
  options: { hotspot: recorte, accept: ACEITA },
  fields: [alt, ...campos],
  validation: (r) => [
    r.assetRequired().error('Envie a foto'),
    r.custom(larguraMinima(minimo)),
    ...regras.map((regra) => r.custom(regra)),
  ],
})

// Dentro de uma lista, a foto não tem nome de campo.
export const fotoDeLista = ({ title = 'Foto', minimo = 700, campos = [] } = {}) => ({
  type: 'image',
  title,
  options: { hotspot: true, accept: ACEITA },
  fields: [alt, ...campos],
  validation: (r) => [r.assetRequired().error('Envie a foto'), r.custom(larguraMinima(minimo))],
  preview: { select: { title: 'alt', media: 'asset' } },
})
