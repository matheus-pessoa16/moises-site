import { defineField, defineType } from 'sanity'

const br = (data) => data?.split('-').reverse().join('/') ?? ''

// O tamanho vem escrito no próprio identificador da imagem: image-abc-2400x900-jpg
const medidas = (imagem) => {
  const m = imagem?.asset?._ref?.match(/-(\d+)x(\d+)-/)
  return m && { largura: Number(m[1]), altura: Number(m[2]) }
}

const conferirArte = ({ minimo, de, ate, ideal }) => (imagem) => {
  const m = medidas(imagem)
  if (!m) return true
  if (m.largura < minimo) return `A arte tem ${m.largura} px de largura. Envie com pelo menos ${minimo} px para não ficar borrada.`
  const forma = m.largura / m.altura
  if (forma < de || forma > ate) return `A arte tem ${m.largura} × ${m.altura} px e não encaixa na faixa. Use ${ideal}.`
  return true
}

// O site mostra um banner por vez: em datas que se cruzam, vale o que começou por último.
const avisarCruzamento = async (doc, contexto) => {
  if (!doc?.inicio || !doc?.fim || doc.pausado) return true
  const id = doc._id.replace(/^drafts\./, '')
  const outro = await contexto.getClient({ apiVersion: '2026-01-01' }).fetch(
    `*[_type == "banner" && !(_id in path("drafts.**")) && _id != $id && pausado != true && inicio <= $fim && fim >= $inicio][0]{nome, inicio, fim}`,
    { id, inicio: doc.inicio, fim: doc.fim },
  )
  return outro ? `As datas cruzam com “${outro.nome}” (${br(outro.inicio)} a ${br(outro.fim)}). O site mostra só um: o que começa por último.` : true
}

export default defineType({
  name: 'banner',
  title: 'Banner',
  type: 'document',
  fieldsets: [
    { name: 'datas', title: 'Quando aparece', options: { columns: 2 } },
    { name: 'clique', title: 'Ao clicar no banner' },
  ],
  fields: [
    defineField({
      name: 'nome',
      title: 'Nome da campanha',
      description: 'Só para você achar aqui na lista. Não aparece no site.',
      type: 'string',
      validation: (r) => r.required().error('Dê um nome para a campanha'),
    }),
    defineField({
      name: 'inicio',
      title: 'Primeiro dia',
      type: 'date',
      fieldset: 'datas',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (r) => r.required().error('Escolha o primeiro dia'),
    }),
    defineField({
      name: 'fim',
      title: 'Último dia',
      type: 'date',
      fieldset: 'datas',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (r) =>
        r.required().error('Escolha o último dia').custom((fim, { document }) =>
          !fim || !document?.inicio || fim >= document.inicio || 'O último dia não pode ser antes do primeiro'),
    }),
    defineField({
      name: 'pausado',
      title: 'Pausar este banner',
      description: 'Tira do site sem apagar. Publique depois de mudar.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'computador',
      title: 'Arte para computador',
      description: 'Deitada, em 2400 × 900 px. Ela aparece inteira, de ponta a ponta da tela.',
      type: 'image',
      options: { accept: 'image/jpeg,image/png,image/webp' },
      validation: (r) => [
        r.assetRequired().error('Envie a arte para computador'),
        r.custom(conferirArte({ minimo: 1600, de: 2, ate: 4, ideal: '2400 × 900 px' })),
      ],
    }),
    defineField({
      name: 'celular',
      title: 'Arte para celular',
      description: 'Em pé, em 1080 × 1350 px, com letras grandes. A arte do computador ficaria ilegível aqui.',
      type: 'image',
      options: { accept: 'image/jpeg,image/png,image/webp' },
      validation: (r) => [
        r.assetRequired().error('Envie a arte para celular'),
        r.custom(conferirArte({ minimo: 800, de: 0.7, ate: 1.2, ideal: '1080 × 1350 px' })),
      ],
    }),
    defineField({
      name: 'descricao',
      title: 'O que está escrito na arte',
      description: 'Copie os textos da arte, com a oferta e o prazo. É o que lê quem não enxerga a imagem.',
      type: 'text',
      rows: 2,
      validation: (r) => r.required().error('Escreva o que está na arte'),
    }),
    defineField({
      name: 'clique',
      title: 'Para onde vai',
      type: 'string',
      fieldset: 'clique',
      initialValue: 'whatsapp',
      options: {
        layout: 'radio',
        list: [
          { value: 'whatsapp', title: 'Abre o WhatsApp da loja' },
          { value: 'pagina', title: 'Abre uma página do site' },
          { value: 'nada', title: 'Nada, é só um aviso' },
        ],
      },
      validation: (r) => r.required().error('Escolha uma opção'),
    }),
    defineField({
      name: 'mensagem',
      title: 'Mensagem que já vai escrita',
      description: 'Exemplo: Olá! Vi a promoção de Carnaval no site.',
      type: 'string',
      fieldset: 'clique',
      hidden: ({ document }) => document?.clique !== 'whatsapp',
    }),
    defineField({
      name: 'pagina',
      title: 'Página',
      type: 'string',
      fieldset: 'clique',
      options: {
        list: [
          { value: '/servicos', title: 'Serviços' },
          { value: '/galeria', title: 'Galeria' },
          { value: '/sobre', title: 'Sobre' },
          { value: '/contato', title: 'Contato' },
        ],
      },
      hidden: ({ document }) => document?.clique !== 'pagina',
      validation: (r) => r.custom((pagina, { document }) => document?.clique !== 'pagina' || Boolean(pagina) || 'Escolha a página'),
    }),
  ],
  validation: (r) => r.custom(avisarCruzamento).warning(),
  orderings: [{ name: 'recentes', title: 'Mais recentes', by: [{ field: 'inicio', direction: 'desc' }] }],
  preview: {
    select: { nome: 'nome', inicio: 'inicio', fim: 'fim', pausado: 'pausado', media: 'computador' },
    prepare: ({ nome, inicio, fim, pausado, media }) => ({
      title: nome || 'Sem nome',
      subtitle: pausado ? 'Pausado' : inicio && fim ? `${br(inicio)} a ${br(fim)}` : 'Sem datas',
      media,
    }),
  },
})
