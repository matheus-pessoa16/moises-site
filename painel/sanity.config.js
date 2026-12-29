import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { ptBRLocale } from '@sanity/locale-pt-br'
import projeto from './projeto.json'
import banner from './schemas/banner.js'
import { FRENTES } from './schemas/frentes.js'
import { abertura, album, festas, frente, loja, montagem, prateleira } from './schemas/fotos.js'

// Uma ficha só de cada: o site tem um lugar para elas, então não se cria nem se apaga.
const UNICAS = ['abertura', 'frente', 'festas', 'prateleira', 'montagem', 'loja']
const PROIBIDAS = ['unpublish', 'delete', 'duplicate']

const ficha = (S, tipo, titulo, id = tipo) =>
  S.listItem().id(id).title(titulo).schemaType(tipo).child(S.document().schemaType(tipo).documentId(id).title(titulo))

export default defineConfig({
  title: 'Site Moisés Nunes',
  projectId: projeto.projectId || 'semprojeto',
  dataset: projeto.dataset,
  plugins: [
    structureTool({
      title: 'Conteúdo',
      structure: (S) =>
        S.list()
          .title('Site Moisés Nunes')
          .items([
            S.listItem()
              .title('Banners')
              .child(S.documentTypeList('banner').title('Banners').defaultOrdering([{ field: 'inicio', direction: 'desc' }])),
            S.listItem()
              .title('Galeria')
              .child(S.documentTypeList('album').title('Galeria').defaultOrdering([{ field: 'posicao', direction: 'asc' }])),
            S.divider(),
            ficha(S, 'abertura', 'Abertura do site'),
            S.listItem()
              .title('Serviços')
              .child(S.list().title('Serviços').items(FRENTES.map((f) => ficha(S, 'frente', f.title, `frente-${f.value}`)))),
            ficha(S, 'festas', 'Festas da página inicial'),
            ficha(S, 'prateleira', 'Peças em 3D e laser'),
            ficha(S, 'montagem', 'Do chão à festa'),
            ficha(S, 'loja', 'Fotos da loja'),
          ]),
    }),
    ptBRLocale(),
  ],
  schema: {
    types: [banner, album, abertura, frente, festas, prateleira, montagem, loja],
    templates: (modelos) => modelos.filter((m) => !UNICAS.includes(m.schemaType)),
  },
  document: {
    actions: (acoes, { schemaType }) => (UNICAS.includes(schemaType) ? acoes.filter((a) => !PROIBIDAS.includes(a.action)) : acoes),
  },
})
