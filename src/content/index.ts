// Exporta todos os módulos de conteúdo (grade exclusivamente Vue)
import { vueBasicsModule } from './vue-basics'
import { vueEcosystemModule } from './vue-ecosystem'
import type { Module } from '../types'

export const modulesData: Record<string, Module> = {
  'vue-basics': vueBasicsModule,
  'vue-ecosystem': vueEcosystemModule,
}

export { vueBasicsModule, vueEcosystemModule }
