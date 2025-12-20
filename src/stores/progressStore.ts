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
import type {
  UserProgress,
  ModuleProgress,
  SectionProgress,
  UnlockedAchievement,
  UserStats,
} from '@/types'
import { STORAGE_KEYS, QUIZ_CONFIG } from '@/config'
import { modulesData } from '@/content'
import { ACHIEVEMENTS } from '@/config/achievements'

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

  /**
   * Total de conquistas desbloqueadas
   */
  const totalAchievements = computed(() => progress.value.achievements.length)

  /**
   * Conquistas por categoria
   */
  const achievementsByCategory = computed(() => {
    const byCategory: Record<string, number> = {
      progress: 0,
      mastery: 0,
      consistency: 0,
      completion: 0,
    }

    progress.value.achievements.forEach((unlocked) => {
      const achievement = ACHIEVEMENTS.find((a) => a.id === unlocked.achievementId)
      if (achievement && achievement.category) {
        byCategory[achievement.category] = (byCategory[achievement.category] || 0) + 1
      }
    })

    return byCategory
  })

  /**
   * Total de pontos de conquistas
   */
  const totalPoints = computed(() => {
    return progress.value.achievements.reduce((total, unlocked) => {
      const achievement = ACHIEVEMENTS.find((a) => a.id === unlocked.achievementId)
      return total + (achievement?.points || 0)
    }, 0)
  })

  /**
   * Tempo estimado para completar todos os módulos (em horas)
   */
  const estimatedTimeRemaining = computed(() => {
    const totalModules = Object.keys(modulesData).length
    const completedModules = Object.values(progress.value.modules).filter((m) => m.completed).length
    const remainingModules = totalModules - completedModules

    // Estimativa: 2 horas por módulo
    return remainingModules * 2
  })

  /**
   * Última seção acessada (para "Continuar de onde parou")
   */
  const lastAccessedSection = computed(() => {
    if (!progress.value.currentModule || !progress.value.currentSection) {
      return null
    }

    return {
      moduleId: progress.value.currentModule,
      sectionId: progress.value.currentSection,
    }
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
    updateStats()

    // Verifica conquista de dedicado (todos exercícios de uma seção)
    if (exercisesCompleted === totalExercises && totalExercises > 0) {
      unlockAchievement('dedicado')
    }

    checkAndUnlockAchievements()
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
    updateStats()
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

    // Conquista de perfeccionista (100% no quiz)
    if (module.quizScore === 100) {
      unlockAchievement('perfeccionista')
    }

    updateModuleProgress(moduleId)
    updateStats()
    checkAndUnlockAchievements()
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
      achievements: [],
      stats: createDefaultStats(),
    }
  }

  /**
   * Desbloqueia uma conquista
   */
  function unlockAchievement(achievementId: string): boolean {
    // Verifica se já foi desbloqueada
    const alreadyUnlocked = progress.value.achievements.some(
      (a) => a.achievementId === achievementId
    )

    if (alreadyUnlocked) {
      return false
    }

    // Adiciona conquista
    const unlocked: UnlockedAchievement = {
      achievementId,
      unlockedAt: new Date().toISOString(),
    }

    progress.value.achievements.push(unlocked)
    return true
  }

  /**
   * Verifica e desbloqueia conquistas automaticamente
   */
  function checkAndUnlockAchievements(): string[] {
    const newAchievements: string[] = []

    // Primeiro Passo - completar primeira seção
    const totalSectionsCompleted = Object.values(progress.value.modules).reduce((total, module) => {
      return total + Object.values(module.sections).filter((s) => s.completed).length
    }, 0)

    if (totalSectionsCompleted >= 1 && unlockAchievement('primeiro-passo')) {
      newAchievements.push('primeiro-passo')
    }

    // Maratonista - completar módulo inteiro
    const completedModules = Object.values(progress.value.modules).filter((m) => m.completed)
    if (completedModules.length >= 1 && unlockAchievement('maratonista')) {
      newAchievements.push('maratonista')
    }

    // Expert - completar todos os 4 módulos
    if (completedModules.length >= 4 && unlockAchievement('expert')) {
      newAchievements.push('expert')
    }

    // Quiz Master - passar em todos os quizzes
    const allQuizzesPassed = Object.values(progress.value.modules).every(
      (m) => m.quizCompleted && m.quizScore >= QUIZ_CONFIG.PASSING_SCORE
    )
    if (
      allQuizzesPassed &&
      Object.keys(progress.value.modules).length >= 4 &&
      unlockAchievement('quiz-master')
    ) {
      newAchievements.push('quiz-master')
    }

    // Conquistas por módulo específico
    const moduleAchievements: Record<string, string> = {
      javascript: 'iniciante-js',
      typescript: 'mestre-ts',
      'vue-basics': 'vue-iniciante',
      'vue-ecosystem': 'vue-avancado',
    }

    Object.entries(moduleAchievements).forEach(([moduleId, achievementId]) => {
      const module = progress.value.modules[moduleId]
      if (module?.completed && unlockAchievement(achievementId)) {
        newAchievements.push(achievementId)
      }
    })

    return newAchievements
  }

  /**
   * Atualiza estatísticas do usuário
   */
  function updateStats(): void {
    const stats = progress.value.stats

    // Total de exercícios completados
    stats.totalExercisesCompleted = Object.values(progress.value.modules).reduce(
      (total, module) => {
        return (
          total +
          Object.values(module.sections).reduce(
            (sum, section) => sum + section.exercisesCompleted,
            0
          )
        )
      },
      0
    )

    // Total de quizzes passados
    stats.totalQuizzesPassed = Object.values(progress.value.modules).filter(
      (m) => m.quizCompleted && m.quizScore >= QUIZ_CONFIG.PASSING_SCORE
    ).length

    // Total de seções completadas
    stats.totalSectionsCompleted = Object.values(progress.value.modules).reduce((total, module) => {
      return total + Object.values(module.sections).filter((s) => s.completed).length
    }, 0)

    // Melhor pontuação em quiz
    const allScores = Object.values(progress.value.modules)
      .filter((m) => m.quizCompleted)
      .map((m) => m.quizScore)

    if (allScores.length > 0) {
      stats.bestQuizScore = Math.max(...allScores)
    }

    // Atualiza última data de acesso
    const today = new Date().toISOString().split('T')[0]!
    const lastAccess = stats.lastAccessDate?.split('T')[0]

    if (lastAccess && typeof lastAccess === 'string' && lastAccess !== today) {
      // Verifica se é dia consecutivo
      const lastDate = new Date(lastAccess)
      const todayDate = new Date(today)
      const diffDays = Math.floor(
        (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (diffDays === 1) {
        stats.currentStreak++

        // Conquista de persistência
        if (stats.currentStreak >= 3) {
          unlockAchievement('persistente')
        }
      } else if (diffDays > 1) {
        stats.currentStreak = 1
      }

      stats.lastAccessDate = new Date().toISOString()
    }
  }

  /**
   * Exporta progresso como JSON
   */
  function exportProgress(): string {
    return JSON.stringify(progress.value, null, 2)
  }

  /**
   * Importa progresso de JSON
   */
  function importProgress(jsonData: string): boolean {
    try {
      const imported = JSON.parse(jsonData) as UserProgress

      // Validação básica
      if (!imported.modules || !imported.startedAt || !imported.achievements || !imported.stats) {
        return false
      }

      progress.value = imported
      return true
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Erro ao importar progresso:', e)
      return false
    }
  }

  /**
   * Cria estatísticas padrão
   */
  function createDefaultStats(): UserStats {
    return {
      totalExercisesCompleted: 0,
      totalQuizzesPassed: 0,
      totalProjectsCompleted: 0,
      totalSectionsCompleted: 0,
      totalStudyTime: 0,
      bestQuizScore: 0,
      currentStreak: 0,
      lastAccessDate: new Date().toISOString(),
    }
  }

  /**
   * Retorna um resumo estatístico para o dashboard
   */
  function getDashboardStats() {
    const totalModules = Object.keys(modulesData).length
    const completedModules = Object.values(progress.value.modules).filter((m) => m.completed).length
    const inProgressModules = Object.values(progress.value.modules).filter(
      (m) => !m.completed && m.progress > 0
    ).length

    return {
      totalModules,
      completedModules,
      inProgressModules,
      overallProgress: overallProgress.value,
      totalPoints: totalPoints.value,
      achievements: totalAchievements.value,
      ...progress.value.stats,
    }
  }

  /**
   * Estima tempo de conclusão de um módulo baseado no progresso atual
   */
  function getModuleEstimatedTime(moduleId: string): string {
    const moduleProgress = getModuleProgress(moduleId)
    if (!moduleProgress || moduleProgress.completed) return 'Concluído'
    if (moduleProgress.progress === 0) return '~4 horas'

    const remainingPercent = 100 - moduleProgress.progress
    const estimatedMinutes = (remainingPercent / 100) * 240 // 4 horas = 240 min

    if (estimatedMinutes < 60) {
      return `~${Math.round(estimatedMinutes)} min`
    }

    return `~${Math.round(estimatedMinutes / 60)} horas`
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
        const parsed = JSON.parse(saved) as UserProgress

        // Migração: adiciona achievements e stats se não existirem
        if (!parsed.achievements) {
          parsed.achievements = []
        }
        if (!parsed.stats) {
          parsed.stats = createDefaultStats()
        }

        return parsed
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
      achievements: [],
      stats: createDefaultStats(),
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
    totalAchievements,
    achievementsByCategory,
    totalPoints,
    estimatedTimeRemaining,
    lastAccessedSection,

    // Funções auxiliares
    getModuleProgress,
    getSectionProgress,
    getDashboardStats,
    getModuleEstimatedTime,

    // Actions
    initializeModule,
    completeSection,
    completeExercise,
    completeQuiz,
    setCurrentPosition,
    resetProgress,
    unlockAchievement,
    checkAndUnlockAchievements,
    updateStats,
    exportProgress,
    importProgress,
  }
})
