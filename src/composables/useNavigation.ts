/**
 * Composable: useNavigation
 *
 * Gerencia navegação entre seções, módulos e exercícios.
 *
 * CONCEITOS DEMONSTRADOS:
 * - Computed properties para estados derivados
 * - Integração com Vue Router
 * - Reutilização de lógica de navegação
 */

import { computed, type ComputedRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { modulesData } from '@/content'
import type { Module, Section } from '@/types'

/**
 * Interface de retorno do composable
 */
interface UseNavigationReturn {
  // Estado derivado
  moduleId: ComputedRef<string>
  sectionId: ComputedRef<string>
  currentModule: ComputedRef<Module | undefined>
  currentSection: ComputedRef<Section | undefined>
  sectionIndex: ComputedRef<number>
  totalSections: ComputedRef<number>

  // Verificações
  hasNextSection: ComputedRef<boolean>
  hasPrevSection: ComputedRef<boolean>
  isFirstSection: ComputedRef<boolean>
  isLastSection: ComputedRef<boolean>

  // Navegação
  goToSection: (sectionId: string) => void
  goToNextSection: () => void
  goToPrevSection: () => void
  goToModule: (moduleId: string) => void
  goToQuiz: () => void
  goToProject: (projectId: string) => void
  goHome: () => void
}

/**
 * Composable para navegação na plataforma
 */
export function useNavigation(): UseNavigationReturn {
  const route = useRoute()
  const router = useRouter()

  // ============================================
  // COMPUTED - ESTADO DERIVADO
  // ============================================

  /**
   * ID do módulo atual (da URL)
   *
   * CONCEITO - Route Params:
   * Vue Router extrai parâmetros da URL automaticamente
   * /modulo/javascript → params.moduleId = 'javascript'
   */
  const moduleId = computed(() => route.params.moduleId as string)

  /**
   * ID da seção atual (da URL)
   */
  const sectionId = computed(() => route.params.sectionId as string)

  /**
   * Módulo atual com todos os dados
   */
  const currentModule = computed(() => {
    if (!moduleId.value) return undefined
    return modulesData[moduleId.value]
  })

  /**
   * Seção atual com todos os dados
   *
   * CONCEITO - Optional Chaining (?.):
   * Evita erro se currentModule for undefined
   * currentModule.value?.sections é o mesmo que:
   * currentModule.value ? currentModule.value.sections : undefined
   */
  const currentSection = computed(() => {
    if (!currentModule.value || !sectionId.value) return undefined
    return currentModule.value.sections.find((s) => s.id === sectionId.value)
  })

  /**
   * Índice da seção atual (0-based)
   */
  const sectionIndex = computed(() => {
    if (!currentModule.value || !sectionId.value) return -1
    return currentModule.value.sections.findIndex((s) => s.id === sectionId.value)
  })

  /**
   * Total de seções no módulo
   */
  const totalSections = computed(() => {
    return currentModule.value?.sections.length ?? 0
  })

  // ============================================
  // COMPUTED - VERIFICAÇÕES
  // ============================================

  const hasNextSection = computed(() => {
    return sectionIndex.value < totalSections.value - 1
  })

  const hasPrevSection = computed(() => {
    return sectionIndex.value > 0
  })

  const isFirstSection = computed(() => {
    return sectionIndex.value === 0
  })

  const isLastSection = computed(() => {
    return sectionIndex.value === totalSections.value - 1
  })

  // ============================================
  // FUNÇÕES DE NAVEGAÇÃO
  // ============================================

  /**
   * Navega para uma seção específica
   */
  function goToSection(targetSectionId: string): void {
    if (!moduleId.value) return
    router.push(`/modulo/${moduleId.value}/secao/${targetSectionId}`)
  }

  /**
   * Navega para a próxima seção
   */
  function goToNextSection(): void {
    if (!hasNextSection.value || !currentModule.value) return

    const nextSection = currentModule.value.sections[sectionIndex.value + 1]
    if (nextSection) {
      goToSection(nextSection.id)
    }
  }

  /**
   * Navega para a seção anterior
   */
  function goToPrevSection(): void {
    if (!hasPrevSection.value || !currentModule.value) return

    const prevSection = currentModule.value.sections[sectionIndex.value - 1]
    if (prevSection) {
      goToSection(prevSection.id)
    }
  }

  /**
   * Navega para um módulo
   */
  function goToModule(targetModuleId: string): void {
    router.push(`/modulo/${targetModuleId}`)
  }

  /**
   * Navega para o quiz do módulo atual
   */
  function goToQuiz(): void {
    if (!moduleId.value) return
    router.push(`/modulo/${moduleId.value}/quiz`)
  }

  /**
   * Navega para um projeto específico
   */
  function goToProject(projectId: string): void {
    if (!moduleId.value) return
    router.push(`/modulo/${moduleId.value}/projeto/${projectId}`)
  }

  /**
   * Navega para a home
   */
  function goHome(): void {
    router.push('/')
  }

  // ============================================
  // RETORNO
  // ============================================

  return {
    // Estado
    moduleId,
    sectionId,
    currentModule,
    currentSection,
    sectionIndex,
    totalSections,

    // Verificações
    hasNextSection,
    hasPrevSection,
    isFirstSection,
    isLastSection,

    // Navegação
    goToSection,
    goToNextSection,
    goToPrevSection,
    goToModule,
    goToQuiz,
    goToProject,
    goHome,
  }
}
