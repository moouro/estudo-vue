// Exporta todos os módulos de conteúdo
import { javascriptModule } from './javascript'
import { typescriptModule } from './typescript'
import { vueBasicsModule } from './vue-basics'
import { vueEcosystemModule } from './vue-ecosystem'
import type { Module } from '../types'

export const modulesData: Record<string, Module> = {
    'javascript': javascriptModule,
    'typescript': typescriptModule,
    'vue-basics': vueBasicsModule,
    'vue-ecosystem': vueEcosystemModule
}

export { javascriptModule, typescriptModule, vueBasicsModule, vueEcosystemModule }
