/**
 * Configuração dos Módulos do Curso
 *
 * Este arquivo centraliza as informações dos módulos para evitar duplicação.
 *
 * CONCEITO IMPORTANTE - DRY (Don't Repeat Yourself):
 * Ao invés de definir os mesmos dados em vários lugares,
 * definimos aqui e importamos onde precisar.
 *
 * ANTES (duplicação em AppSidebar.vue e HomeView.vue):
 * const modules = [{ id: 'javascript', ... }]
 *
 * DEPOIS (centralizado):
 * import { MODULES_CONFIG } from '@config/modules'
 */

import type { ModuleConfig } from '@/types'

/**
 * Configuração de cada módulo do curso
 *
 * Esta é a "fonte da verdade" (single source of truth)
 * para informações de módulos usadas na UI.
 */
export const MODULES_CONFIG: ModuleConfig[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Domine os fundamentos da linguagem mais popular da web',
    icon: '🟨',
    color: 'javascript',
    topics: [
      'Variáveis e Tipos',
      'Operadores e Condicionais',
      'Loops e Arrays',
      'Funções',
      'Objetos',
      'Métodos de Array',
      'ES6+ Moderno',
      'Async/Await',
    ],
    sectionsCount: 8,
    projectsCount: 8,
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    description: 'Adicione tipagem estática ao JavaScript para código mais seguro',
    icon: '🔷',
    color: 'typescript',
    topics: ['Tipos Básicos', 'Interfaces e Types', 'Generics', 'Utility Types', 'Type Guards'],
    sectionsCount: 3,
    projectsCount: 3,
  },
  {
    id: 'vue-basics',
    title: 'Vue 3 Fundamentos',
    description: 'Aprenda o framework progressivo para construir interfaces',
    icon: '💚',
    color: 'vue',
    topics: ['Composition API', 'Reatividade', 'Componentes', 'Diretivas'],
    sectionsCount: 4,
    projectsCount: 4,
  },
  {
    id: 'vue-ecosystem',
    title: 'Ecossistema Vue',
    description: 'Explore as ferramentas que completam o Vue.js',
    icon: '🌐',
    color: 'vue',
    topics: ['Vue Router', 'Pinia', 'Testes'],
    sectionsCount: 3,
    projectsCount: 3,
  },
]

/**
 * Helper para buscar um módulo pelo ID
 *
 * Exemplo de uso:
 * const jsModule = getModuleById('javascript')
 */
export const getModuleById = (id: string): ModuleConfig | undefined => {
  return MODULES_CONFIG.find((module) => module.id === id)
}

/**
 * Mapa de cores para gradientes dos módulos
 *
 * Usado para aplicar estilos dinâmicos baseados no módulo.
 */
export const MODULE_GRADIENTS: Record<string, string> = {
  javascript: 'linear-gradient(135deg, #f7df1e 0%, #f0c000 100%)',
  typescript: 'linear-gradient(135deg, #3178c6 0%, #235a9e 100%)',
  vue: 'linear-gradient(135deg, #42b883 0%, #35495e 100%)',
}

/**
 * Títulos das páginas por módulo (usado no header)
 */
export const MODULE_PAGE_TITLES: Record<string, string> = {
  javascript: 'JavaScript Fundamentos',
  typescript: 'TypeScript Essencial',
  'vue-basics': 'Vue 3 Fundamentos',
  'vue-ecosystem': 'Ecossistema Vue',
}
