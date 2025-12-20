/**
 * Progress Store - Gerenciamento de Progresso do Usuário
 *
 * CONCEITOS IMPORTANTES - PINIA:
 *
 * Pinia é o gerenciador de estado oficial do Vue 3.
 * É como um "banco de dados" global para sua aplicação.
 *
 * QUANDO USAR STORES:
 * - Dados compartilhados entre múltiplos componentes
 * - Estado que precisa persistir entre navegações
 * - Lógica de negócio complexa
 *
 * ESTRUTURA DE UMA STORE:
 * 1. State: Os dados (refs)
 * 2. Getters: Dados calculados (computed)
 * 3. Actions: Funções que modificam o estado
 *
 * SETUP STORES vs OPTION STORES:
 * Usamos a sintaxe "setup" (Composition API) que é mais
 * flexível e similar aos composables.
 *
 * @see https://pinia.vuejs.org/
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { UserProgress, ModuleProgress, SectionProgress } from '@/types'
import { STORAGE_KEYS, QUIZ_CONFIG } from '@/config'
import { modulesData } from '@/content'

/**
 * Store de Progresso
 *
 * Gerencia todo o progresso do usuário na plataforma:
 * - Módulos iniciados
 * - Seções completadas
 * - Exercícios feitos
 * - Pontuações de quizzes
 */
export const useProgressStore = defineStore('progress', () => {
  // ============================================
  // STATE (Estado)
  // Dados reativos da store
  // ============================================

  /**
   * Estado principal do progresso
   *
   * REF: Cria uma referência reativa
   * Qualquer mudança aqui dispara atualizações na UI
   */
  const progress = ref<UserProgress>(loadProgress())

  // ============================================
  // GETTERS (Computed)
  // Valores derivados do estado
  // ============================================

  /**
   * Módulo atual sendo estudado
   */
  const currentModule = computed(() => progress.value.currentModule)

  /**
   * Seção atual sendo estudada
   */
  const currentSection = computed(() => progress.value.currentSection)

  /**
   * Progresso geral em porcentagem (média de todos os módulos)
   *
   * REDUCE: Método de array que "reduz" uma lista a um único valor
   * Aqui, soma todos os progressos e divide pela quantidade
   */
  const overallProgress = computed(() => {
    const modules = Object.values(progress.value.modules)
    if (modules.length === 0) return 0

    const totalProgress = modules.reduce((sum, m) => sum + (m.progress || 0), 0)
    return Math.round(totalProgress / modules.length)
  })

  // ============================================
  // FUNÇÕES AUXILIARES (não exportadas)
  // ============================================

  /**
   * Retorna progresso de um módulo específico
   */
  const getModuleProgress = (moduleId: string): ModuleProgress | undefined => {
    return progress.value.modules[moduleId]
  }

  /**
   * Retorna progresso de uma seção específica
   */
  const getSectionProgress = (moduleId: string, sectionId: string): SectionProgress | undefined => {
    return progress.value.modules[moduleId]?.sections[sectionId]
  }

  // ============================================
  // ACTIONS (Funções)
  // Modificam o estado
  // ============================================

  /**
   * Inicializa o progresso de um módulo
   *
   * Cria a estrutura inicial se o módulo ainda não existe
   */
  function initializeModule(moduleId: string): void {
    if (!progress.value.modules[moduleId]) {
      progress.value.modules[moduleId] = {
        id: moduleId,
        progress: 0,
        completed: false,
        sections: {},
        quizCompleted: false,
        quizScore: 0,
      }
    }
  }

  /**
   * Marca uma seção como completa
   */
  function completeSection(
    moduleId: string,
    sectionId: string,
    exercisesCompleted: number,
    totalExercises: number
  ): void {
    initializeModule(moduleId)
    const module = progress.value.modules[moduleId]
    if (!module) return

    module.sections[sectionId] = {
      id: sectionId,
      completed: true,
      exercisesCompleted,
      totalExercises,
      completedAt: new Date().toISOString(),
    }

    updateModuleProgress(moduleId)
  }

  /**
   * Registra que um exercício foi completado
   */
  function completeExercise(moduleId: string, sectionId: string, _exerciseId: string): void {
    initializeModule(moduleId)
    const module = progress.value.modules[moduleId]
    if (!module) return

    if (!module.sections[sectionId]) {
      module.sections[sectionId] = {
        id: sectionId,
        completed: false,
        exercisesCompleted: 0,
        totalExercises: 0,
      }
    }

    module.sections[sectionId].exercisesCompleted++
    updateModuleProgress(moduleId)
  }

  /**
   * Registra resultado do quiz
   *
   * Usa QUIZ_CONFIG.PASSING_SCORE (70%) ao invés de número mágico
   */
  function completeQuiz(moduleId: string, score: number, totalQuestions: number): void {
    initializeModule(moduleId)
    const module = progress.value.modules[moduleId]
    if (!module) return

    module.quizCompleted = true
    module.quizScore = Math.round((score / totalQuestions) * 100)

    // Se passou no quiz, marca módulo como completo
    if (module.quizScore >= QUIZ_CONFIG.PASSING_SCORE) {
      module.completed = true
      module.progress = 100
    }

    updateModuleProgress(moduleId)
  }
  /**
   * Atualiza o progresso do módulo baseado nas seções completas
   */
  function updateModuleProgress(moduleId: string): void {
    const module = progress.value.modules[moduleId]
    if (!module) return

    // Busca o total real de seções do módulo
    const moduleData = modulesData[moduleId]
    if (!moduleData) return

    const totalSections = moduleData.sections.length
    const completedSections = Object.values(module.sections).filter((s) => s.completed).length

    module.progress = Math.round((completedSections / totalSections) * 100)
  }

  /**
   * Define a posição atual do usuário (módulo e seção)
   */
  function setCurrentPosition(moduleId: string, sectionId?: string): void {
    progress.value.currentModule = moduleId
    progress.value.currentSection = sectionId
  }

  /**
   * Reseta todo o progresso (cuidado!)
   */
  function resetProgress(): void {
    progress.value = {
      currentModule: '',
      currentSection: '',
      modules: {},
      startedAt: new Date().toISOString(),
    }
  }

  // ============================================
  // PERSISTÊNCIA
  // ============================================

  /**
   * Carrega progresso salvo do localStorage
   */
  function loadProgress(): UserProgress {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROGRESS)
      if (saved) {
        return JSON.parse(saved)
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Erro ao carregar progresso:', e)
    }

    return {
      currentModule: '',
      currentSection: '',
      modules: {},
      startedAt: new Date().toISOString(),
    }
  }

  /**
   * WATCH: Observa mudanças e salva automaticamente
   *
   * O watch "escuta" mudanças no progress e executa
   * a função callback sempre que mudar.
   *
   * { deep: true } significa que observa mudanças
   * em propriedades aninhadas também.
   */
  watch(
    progress,
    (newProgress) => {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(newProgress))
    },
    { deep: true }
  )

  // ============================================
  // RETORNO PÚBLICO
  // ============================================

  return {
    // State
    progress,

    // Getters
    currentModule,
    currentSection,
    overallProgress,

    // Funções auxiliares
    getModuleProgress,
    getSectionProgress,

    // Actions
    initializeModule,
    completeSection,
    completeExercise,
    completeQuiz,
    setCurrentPosition,
    resetProgress,
  }
})
