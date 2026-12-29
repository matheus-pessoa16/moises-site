import { defineCliConfig } from 'sanity/cli'
import projeto from './projeto.json' with { type: 'json' }

export default defineCliConfig({
  api: { projectId: projeto.projectId || 'semprojeto', dataset: projeto.dataset },
  // o painel publicado em moisesnunes.sanity.studio
  deployment: { appId: 'hz3jr09acfbuwfzbfxcopynm' },
})
