/**
 * Configuração dos Módulos do Curso (grade exclusivamente Vue)
 *
 * Contagens de seções, exercícios e projetos são derivadas diretamente
 * do conteúdo real em `modulesData`.
 */

import type { ModuleConfig } from '@/types'
import { vueBasicsModule, vueEcosystemModule } from '@/content'

/**
 * Configuração de cada módulo do curso
 */
export const MODULES_CONFIG: ModuleConfig[] = [
  {
    id: vueBasicsModule.id,
    title: vueBasicsModule.title,
    description: vueBasicsModule.description,
    icon: 'layers',
    color: 'vue',
    topics: [
      'Composition API',
      'Reatividade',
      'Ciclo de Vida',
      'Props e Eventos',
      'Formulários',
      'Slots e Provide/Inject',
    ],
    sectionsCount: vueBasicsModule.sections.length,
    exercisesCount: vueBasicsModule.sections.reduce(
      (sum, section) => sum + section.exercises.length,
      0
    ),
    projectsCount: vueBasicsModule.sections.filter((section) => Boolean(section.project)).length,
  },
  {
    id: vueEcosystemModule.id,
    title: vueEcosystemModule.title,
    description: vueEcosystemModule.description,
    icon: 'compass',
    color: 'vue',
    topics: ['Vue Router', 'Pinia', 'Composables', 'Testes', 'VueUse'],
    sectionsCount: vueEcosystemModule.sections.length,
    exercisesCount: vueEcosystemModule.sections.reduce(
      (sum, section) => sum + section.exercises.length,
      0
    ),
    projectsCount: vueEcosystemModule.sections.filter((section) => Boolean(section.project)).length,
  },
]

/**
 * Helper para buscar um módulo pelo ID
 */
export const getModuleById = (id: string): ModuleConfig | undefined => {
  return MODULES_CONFIG.find((module) => module.id === id)
}

/**
 * Títulos das páginas por módulo
 */
export const MODULE_PAGE_TITLES: Record<string, string> = {
  'vue-basics': vueBasicsModule.title,
  'vue-ecosystem': vueEcosystemModule.title,
}
