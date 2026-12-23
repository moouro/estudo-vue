/**
 * Testes do Progress Store (grade exclusivamente Vue)
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProgressStore } from '@/stores/progressStore'
import { vueBasicsModule } from '@/content'

// Mock do localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('useProgressStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  it('deve inicializar com valores padrão', () => {
    const store = useProgressStore()

    expect(store.currentModule).toBe('')
    expect(store.overallProgress).toBe(0)
  })

  it('deve inicializar um módulo Vue corretamente', () => {
    const store = useProgressStore()

    store.initializeModule('vue-basics')

    const moduleProgress = store.getModuleProgress('vue-basics')
    expect(moduleProgress).toBeDefined()
    expect(moduleProgress?.id).toBe('vue-basics')
    expect(moduleProgress?.progress).toBe(0)
    expect(moduleProgress?.completed).toBe(false)
  })

  it('não deve inicializar módulos removidos (JS/TS)', () => {
    const store = useProgressStore()

    store.initializeModule('javascript')
    store.initializeModule('typescript')

    expect(store.getModuleProgress('javascript')).toBeUndefined()
    expect(store.getModuleProgress('typescript')).toBeUndefined()
  })

  it('deve marcar seção Vue como completa e calcular overallProgress só com módulos Vue', () => {
    const store = useProgressStore()
    store.initializeModule('vue-basics')

    store.completeSection('vue-basics', 'composition-api', 3, 3)

    const sectionProgress = store.getSectionProgress('vue-basics', 'composition-api')
    expect(sectionProgress?.completed).toBe(true)
    expect(sectionProgress?.exercisesCompleted).toBe(3)

    const expectedModuleProgress = Math.round((1 / vueBasicsModule.sections.length) * 100)
    expect(store.getModuleProgress('vue-basics')?.progress).toBe(expectedModuleProgress)
    expect(store.overallProgress).toBe(Math.round(expectedModuleProgress / 2))
  })

  it('deve registrar pontuação do quiz', () => {
    const store = useProgressStore()
    store.initializeModule('vue-basics')

    store.completeQuiz('vue-basics', 8, 10)

    const moduleProgress = store.getModuleProgress('vue-basics')
    expect(moduleProgress?.quizCompleted).toBe(true)
    expect(moduleProgress?.quizScore).toBe(80)
    expect(moduleProgress?.completed).toBe(true)
  })

  it('não deve marcar módulo como completo se quiz < 70%', () => {
    const store = useProgressStore()
    store.initializeModule('vue-basics')

    store.completeQuiz('vue-basics', 5, 10)

    const moduleProgress = store.getModuleProgress('vue-basics')
    expect(moduleProgress?.quizCompleted).toBe(true)
    expect(moduleProgress?.quizScore).toBe(50)
    expect(moduleProgress?.completed).toBe(false)
  })

  it('deve resetar todo o progresso', () => {
    const store = useProgressStore()
    store.initializeModule('vue-basics')
    store.completeSection('vue-basics', 'composition-api', 3, 3)

    store.resetProgress()

    expect(store.getModuleProgress('vue-basics')).toBeUndefined()
    expect(store.overallProgress).toBe(0)
  })

  it('deve atualizar posição atual', () => {
    const store = useProgressStore()

    store.setCurrentPosition('vue-basics', 'composition-api')

    expect(store.currentModule).toBe('vue-basics')
    expect(store.currentSection).toBe('composition-api')
  })

  it('deve ignorar progresso e conquistas legadas de JS/TS mantendo Vue intacto', () => {
    localStorageMock.getItem.mockReturnValue(
      JSON.stringify({
        currentModule: 'javascript',
        currentSection: 'variaveis-tipos',
        startedAt: '2026-01-01T00:00:00.000Z',
        modules: {
          javascript: {
            id: 'javascript',
            progress: 100,
            completed: true,
            sections: {},
            quizCompleted: true,
            quizScore: 100,
          },
          typescript: {
            id: 'typescript',
            progress: 100,
            completed: true,
            sections: {},
            quizCompleted: true,
            quizScore: 90,
          },
          'vue-basics': {
            id: 'vue-basics',
            progress: 50,
            completed: false,
            sections: {
              'composition-api': {
                id: 'composition-api',
                completed: true,
                exercisesCompleted: 3,
                totalExercises: 3,
              },
            },
            quizCompleted: false,
            quizScore: 0,
          },
        },
        achievements: [
          { achievementId: 'iniciante-js', unlockedAt: '2026-01-02T00:00:00.000Z' },
          { achievementId: 'mestre-ts', unlockedAt: '2026-01-03T00:00:00.000Z' },
          { achievementId: 'primeiro-passo', unlockedAt: '2026-01-04T00:00:00.000Z' },
        ],
        stats: {
          totalExercisesCompleted: 3,
          totalQuizzesPassed: 0,
          totalProjectsCompleted: 0,
          totalSectionsCompleted: 1,
          totalStudyTime: 0,
          bestQuizScore: 0,
          currentStreak: 1,
          lastAccessDate: '2026-01-04T00:00:00.000Z',
        },
      })
    )

    const store = useProgressStore()

    expect(store.getModuleProgress('javascript')).toBeUndefined()
    expect(store.getModuleProgress('typescript')).toBeUndefined()
    expect(store.getModuleProgress('vue-basics')?.progress).toBe(50)
    expect(store.overallProgress).toBe(25) // (50 + 0) / 2
    expect(store.lastAccessedSection).toBeNull()
    expect(store.totalAchievements).toBe(1) // apenas primeiro-passo
    expect(store.totalPoints).toBe(10)
    expect(store.getDashboardStats().totalModules).toBe(2)
  })
})
