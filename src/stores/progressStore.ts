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

  const validModuleIds = Object.keys(modulesData)
  const validAchievementIds = new Set(ACHIEVEMENTS.map((a) => a.id))

  function isValidModule(moduleId: string): boolean {
    return Object.prototype.hasOwnProperty.call(modulesData, moduleId)
  }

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
   * Progresso geral em porcentagem (média apenas dos módulos Vue reais)
   */
  const overallProgress = computed(() => {
    if (validModuleIds.length === 0) return 0

    const totalProgress = validModuleIds.reduce(
      (sum, moduleId) => sum + (progress.value.modules[moduleId]?.progress || 0),
      0
    )
    return Math.round(totalProgress / validModuleIds.length)
  })

  /**
   * Conquistas desbloqueadas válidas (ignora conquistas legadas de JS/TS)
   */
  const validUnlockedAchievements = computed(() =>
    progress.value.achievements.filter((unlocked) => validAchievementIds.has(unlocked.achievementId))
  )

  /**
   * Total de conquistas desbloqueadas
   */
  const totalAchievements = computed(() => validUnlockedAchievements.value.length)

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

    validUnlockedAchievements.value.forEach((unlocked) => {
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
    return validUnlockedAchievements.value.reduce((total, unlocked) => {
      const achievement = ACHIEVEMENTS.find((a) => a.id === unlocked.achievementId)
      return total + (achievement?.points || 0)
    }, 0)
  })

  /**
   * Última seção acessada (para "Continuar de onde parou")
   * Ignora referências legadas a módulos removidos (JS/TS).
   */
  const lastAccessedSection = computed(() => {
    const moduleId = progress.value.currentModule
    const sectionId = progress.value.currentSection
    if (!moduleId || !sectionId || !isValidModule(moduleId)) {
      return null
    }

    const moduleData = modulesData[moduleId]
    const sectionExists = moduleData?.sections.some((section) => section.id === sectionId)
    if (!sectionExists) {
      return null
    }

    return {
      moduleId,
      sectionId,
    }
  })

  // ============================================
  // FUNÇÕES AUXILIARES (não exportadas)
  // ============================================

  /**
   * Retorna progresso de um módulo específico (apenas módulos Vue válidos)
   */
  const getModuleProgress = (moduleId: string): ModuleProgress | undefined => {
    if (!isValidModule(moduleId)) return undefined
    return progress.value.modules[moduleId]
  }

  /**
   * Retorna progresso de uma seção específica (apenas módulos Vue válidos)
   */
  const getSectionProgress = (moduleId: string, sectionId: string): SectionProgress | undefined => {
    if (!isValidModule(moduleId)) return undefined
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
    if (!isValidModule(moduleId)) return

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
    const validModules = validModuleIds
      .map((id) => progress.value.modules[id])
      .filter((m): m is ModuleProgress => Boolean(m))

    // Primeiro Passo - completar primeira seção
    const totalSectionsCompleted = validModules.reduce((total, module) => {
      return total + Object.values(module.sections).filter((s) => s.completed).length
    }, 0)

    if (totalSectionsCompleted >= 1 && unlockAchievement('primeiro-passo')) {
      newAchievements.push('primeiro-passo')
    }

    // Maratonista - completar módulo inteiro
    const completedModules = validModules.filter((m) => m.completed)
    if (completedModules.length >= 1 && unlockAchievement('maratonista')) {
      newAchievements.push('maratonista')
    }

    // Expert - completar todos os módulos Vue
    if (
      validModuleIds.length > 0 &&
      completedModules.length >= validModuleIds.length &&
      unlockAchievement('expert')
    ) {
      newAchievements.push('expert')
    }

    // Quiz Master - passar em todos os quizzes Vue
    const allQuizzesPassed =
      validModuleIds.length > 0 &&
      validModuleIds.every((id) => {
        const module = progress.value.modules[id]
        return Boolean(module?.quizCompleted && module.quizScore >= QUIZ_CONFIG.PASSING_SCORE)
      })
    if (allQuizzesPassed && unlockAchievement('quiz-master')) {
      newAchievements.push('quiz-master')
    }

    // Conquistas por módulo específico Vue
    const moduleAchievements: Record<string, string> = {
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
   * Atualiza estatísticas do usuário (apenas módulos Vue)
   */
  function updateStats(): void {
    const stats = progress.value.stats
    const validModules = validModuleIds
      .map((id) => progress.value.modules[id])
      .filter((m): m is ModuleProgress => Boolean(m))

    // Total de exercícios completados
    stats.totalExercisesCompleted = validModules.reduce((total, module) => {
      return (
        total +
        Object.values(module.sections).reduce(
          (sum, section) => sum + section.exercisesCompleted,
          0
        )
      )
    }, 0)

    // Total de quizzes passados
    stats.totalQuizzesPassed = validModules.filter(
      (m) => m.quizCompleted && m.quizScore >= QUIZ_CONFIG.PASSING_SCORE
    ).length

    // Total de seções completadas
    stats.totalSectionsCompleted = validModules.reduce((total, module) => {
      return total + Object.values(module.sections).filter((s) => s.completed).length
    }, 0)

    // Melhor pontuação em quiz
    const allScores = validModules.filter((m) => m.quizCompleted).map((m) => m.quizScore)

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
    const totalModules = validModuleIds.length
    const validModules = validModuleIds
      .map((id) => progress.value.modules[id])
      .filter((m): m is ModuleProgress => Boolean(m))
    const completedModules = validModules.filter((m) => m.completed).length
    const inProgressModules = validModules.filter((m) => !m.completed && m.progress > 0).length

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
    lastAccessedSection,

    // Funções auxiliares
    getModuleProgress,
    getSectionProgress,
    getDashboardStats,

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
