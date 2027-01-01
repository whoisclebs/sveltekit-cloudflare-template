import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'my-project',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_als'],
    observability: { enabled: true },
  },
})
