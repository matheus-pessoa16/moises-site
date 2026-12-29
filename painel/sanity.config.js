import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { ptBRLocale } from '@sanity/locale-pt-br'
import projeto from './projeto.json'
import banner from './schemas/banner.js'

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
          ]),
    }),
    ptBRLocale(),
  ],
  schema: { types: [banner] },
})
