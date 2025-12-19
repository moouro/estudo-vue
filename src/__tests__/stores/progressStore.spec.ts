/**
 * Testes do Progress Store
 *
 * CONCEITOS DE TESTES:
 *
 * 1. DESCRIBE: Agrupa testes relacionados
 * 2. IT/TEST: Define um caso de teste individual
 * 3. EXPECT: Faz asserções sobre o resultado
 * 4. BEFOREEACH: Executa antes de cada teste
 *
 * PADRÃO AAA (Arrange, Act, Assert):
 * - Arrange: Prepara os dados de teste
 * - Act: Executa a ação a ser testada
 * - Assert: Verifica o resultado
 *
 * COMO EXECUTAR:
 * - npm run test: Executa todos os testes
 * - npm run test:ui: Interface gráfica
 * - npm run test:coverage: Com cobertura
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProgressStore } from '@/stores/progressStore'

// Mock do localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

// Substitui localStorage global pelo mock
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('useProgressStore', () => {
  /**
   * BEFOREEACH:
   * Executa antes de cada teste para garantir
   * um estado limpo
   */
  beforeEach(() => {
    // Cria uma nova instância do Pinia para cada teste
    setActivePinia(createPinia())

    // Limpa os mocks
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  /**
   * Teste básico de inicialização
   */
  it('deve inicializar com valores padrão', () => {
    // Arrange & Act
    const store = useProgressStore()

    // Assert
    expect(store.currentModule).toBe('')
    expect(store.overallProgress).toBe(0)
  })

  /**
   * Teste de inicialização de módulo
   */
  it('deve inicializar um módulo corretamente', () => {
    // Arrange
    const store = useProgressStore()

    // Act
    store.initializeModule('javascript')

    // Assert
    const moduleProgress = store.getModuleProgress('javascript')
    expect(moduleProgress).toBeDefined()
    expect(moduleProgress?.id).toBe('javascript')
    expect(moduleProgress?.progress).toBe(0)
    expect(moduleProgress?.completed).toBe(false)
  })

  /**
   * Teste de completar seção
   */
  it('deve marcar seção como completa', () => {
    // Arrange
    const store = useProgressStore()
    store.initializeModule('javascript')

    // Act
    store.completeSection('javascript', 'variaveis-tipos', 2, 2)

    // Assert
    const sectionProgress = store.getSectionProgress('javascript', 'variaveis-tipos')
    expect(sectionProgress?.completed).toBe(true)
    expect(sectionProgress?.exercisesCompleted).toBe(2)
  })

  /**
   * Teste de completar quiz
   */
  it('deve registrar pontuação do quiz', () => {
    // Arrange
    const store = useProgressStore()
    store.initializeModule('javascript')

    // Act
    store.completeQuiz('javascript', 8, 10)

    // Assert
    const moduleProgress = store.getModuleProgress('javascript')
    expect(moduleProgress?.quizCompleted).toBe(true)
    expect(moduleProgress?.quizScore).toBe(80)
    expect(moduleProgress?.completed).toBe(true) // >= 70%
  })

  /**
   * Teste de quiz reprovado
   */
  it('não deve marcar módulo como completo se quiz < 70%', () => {
    // Arrange
    const store = useProgressStore()
    store.initializeModule('javascript')

    // Act
    store.completeQuiz('javascript', 5, 10) // 50%

    // Assert
    const moduleProgress = store.getModuleProgress('javascript')
    expect(moduleProgress?.quizCompleted).toBe(true)
    expect(moduleProgress?.quizScore).toBe(50)
    expect(moduleProgress?.completed).toBe(false)
  })

  /**
   * Teste de resetar progresso
   */
  it('deve resetar todo o progresso', () => {
    // Arrange
    const store = useProgressStore()
    store.initializeModule('javascript')
    store.completeSection('javascript', 'variaveis-tipos', 2, 2)

    // Act
    store.resetProgress()

    // Assert
    expect(store.getModuleProgress('javascript')).toBeUndefined()
    expect(store.overallProgress).toBe(0)
  })

  /**
   * Teste de posição atual
   */
  it('deve atualizar posição atual', () => {
    // Arrange
    const store = useProgressStore()

    // Act
    store.setCurrentPosition('javascript', 'funcoes')

    // Assert
    expect(store.currentModule).toBe('javascript')
    expect(store.currentSection).toBe('funcoes')
  })
})
