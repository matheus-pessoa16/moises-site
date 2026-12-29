import { defineCliConfig } from 'sanity/cli'
import projeto from './projeto.json' with { type: 'json' }

export default defineCliConfig({
  api: { projectId: projeto.projectId || 'semprojeto', dataset: projeto.dataset },
})
