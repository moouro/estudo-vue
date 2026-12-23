/**
 * Tipos Principais da Aplicação
 *
 * CONCEITO IMPORTANTE - TypeScript Types:
 * Types definem a "forma" dos dados na aplicação.
 * Isso ajuda a:
 * 1. Detectar erros antes de executar o código
 * 2. Autocompletar no editor (IntelliSense)
 * 3. Documentar o código automaticamente
 *
 * INTERFACE vs TYPE:
 * - Interface: Melhor para objetos, pode ser estendida
 * - Type: Melhor para unions, aliases, e tipos complexos
 */

// ============================================
// TIPOS DE CONFIGURAÇÃO (UI)
// ============================================

/**
 * Cores disponíveis para módulos
 * Union Type: só aceita esses valores específicos
 */
export type ModuleColor = 'vue'

/**
 * Nomes de ícones disponíveis em AppIcon.vue
 */
export type IconName =
  | 'home'
  | 'book'
  | 'layers'
  | 'compass'
  | 'search'
  | 'sun'
  | 'moon'
  | 'settings'
  | 'arrow-right'
  | 'arrow-left'
  | 'check'
  | 'check-circle'
  | 'circle'
  | 'play'
  | 'code'
  | 'folder'
  | 'menu'
  | 'x'
  | 'download'
  | 'upload'
  | 'trash'
  | 'keyboard'
  | 'info'
  | 'alert'
  | 'external-link'
  | 'rotate-ccw'
  | 'eye'
  | 'eye-off'
  | 'chevron-right'
  | 'trophy'
  | 'target'
  | 'star'
  | 'bar-chart'
  | 'lock'
  | 'lightbulb'
  | 'flame'
  | 'award'
  | 'zap'
  | 'graduation-cap'
  | 'flag'

/**
 * Configuração de um módulo para exibição na UI
 * Usado na sidebar e home para mostrar cards de módulos
 */
export interface ModuleConfig {
  /** Identificador único do módulo */
  id: string
  /** Nome exibido na UI */
  title: string
  /** Descrição curta do módulo */
  description: string
  /** Ícone SVG do módulo */
  icon: IconName
  /** Cor do tema (para gradientes) */
  color: ModuleColor
  /** Lista de tópicos abordados */
  topics: string[]
  /** Quantidade de seções */
  sectionsCount: number
  /** Quantidade de exercícios */
  exercisesCount: number
  /** Quantidade de projetos */
  projectsCount: number
}

// ============================================
// TIPOS DE PROGRESSO DO USUÁRIO
// ============================================

/**
 * Progresso geral do usuário na plataforma
 */
export interface UserProgress {
  /** Módulo atual sendo estudado */
  currentModule: string
  /** Seção atual (opcional) */
  currentSection?: string
  /** Progresso por módulo */
  modules: Record<string, ModuleProgress>
  /** Data de início dos estudos */
  startedAt: string
  /** Conquistas desbloqueadas */
  achievements: UnlockedAchievement[]
  /** Estatísticas detalhadas */
  stats: UserStats
}

/**
 * Progresso em um módulo específico
 */
export interface ModuleProgress {
  id: string
  /** Porcentagem de conclusão (0-100) */
  progress: number
  /** Se o módulo foi completado */
  completed: boolean
  /** Progresso por seção */
  sections: Record<string, SectionProgress>
  /** Se o quiz foi feito */
  quizCompleted: boolean
  /** Pontuação do quiz (0-100) */
  quizScore: number
}

/**
 * Progresso em uma seção específica
 */
export interface SectionProgress {
  id: string
  completed: boolean
  exercisesCompleted: number
  totalExercises: number
  completedAt?: string
}

// ============================================
// TIPOS DE CONTEÚDO
// ============================================

/**
 * Estrutura completa de um módulo de conteúdo
 */
export interface Module {
  id: string
  title: string
  description: string
  icon: IconName
  sections: Section[]
  quiz: Quiz
}

/**
 * Seção de um módulo (contém lições, exercícios e projeto)
 */
export interface Section {
  id: string
  title: string
  description: string
  content: LessonContent[]
  exercises: Exercise[]
  project: Project
}

/**
 * Tipos de conteúdo disponíveis em uma lição
 * Discriminated Union: cada tipo tem propriedades específicas
 */
export type LessonContentType = 'text' | 'code' | 'example' | 'tip' | 'warning'

/**
 * Bloco de conteúdo em uma lição
 */
export interface LessonContent {
  id: string
  type: LessonContentType
  content: string
  /** Linguagem para syntax highlighting (opcional) */
  language?: string
}

// ============================================
// TIPOS DE EXERCÍCIOS
// ============================================

/**
 * Exercício de código
 */
export interface Exercise {
  id: string
  title: string
  description: string
  /** Código inicial no editor */
  initialCode: string
  /** Solução para referência */
  solution: string
  /** Dicas progressivas */
  hints: string[]
  /** Como validar se está correto */
  validation: ExerciseValidation
}

/**
 * Tipos de validação de exercícios
 */
export type ValidationType = 'output' | 'function' | 'variable'

/**
 * Configuração de validação de um exercício
 */
export interface ExerciseValidation {
  type: ValidationType
  expected: string | number | boolean | object
  testCases?: TestCase[]
}

/**
 * Caso de teste para validação de funções
 */
export interface TestCase {
  /** Argumentos para passar à função */
  input: unknown[]
  /** Resultado esperado */
  expected: unknown
  /** Descrição do que está sendo testado */
  description: string
}

// ============================================
// TIPOS DE PROJETOS
// ============================================

/**
 * Projeto prático de uma seção
 */
export interface Project {
  id: string
  title: string
  description: string
  /** Lista de objetivos do projeto */
  objectives: string[]
  /** Código inicial */
  starterCode: string
  hints: string[]
  solution: string
}

// ============================================
// TIPOS DE QUIZ
// ============================================

/**
 * Quiz final de um módulo
 */
export interface Quiz {
  id: string
  title: string
  questions: QuizQuestion[]
  /** Porcentagem mínima para passar */
  passingScore: number
}

/**
 * Questão de múltipla escolha
 */
export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  /** Índice da resposta correta (0-based) */
  correctAnswer: number
  /** Explicação mostrada após responder */
  explanation: string
}

// ============================================
// TIPOS DE TEMA
// ============================================

/**
 * Temas disponíveis
 */
export type Theme = 'dark' | 'light'

/**
 * Configurações do usuário
 */
export interface UserSettings {
  theme: Theme
  fontSize: 'small' | 'medium' | 'large'
  reducedMotion: boolean
}

// ============================================
// TIPOS DE RESULTADO DE EXECUÇÃO
// ============================================

/**
 * Resultado da execução de código
 */
export interface CodeExecutionResult {
  /** Se executou com sucesso */
  success: boolean
  /** Output do console */
  output: string[]
  /** Mensagem de erro (se houver) */
  error?: string
  /** Tempo de execução (ms) */
  executionTime: number
}

// ============================================
// TIPOS DE CONQUISTAS (ACHIEVEMENTS)
// ============================================

/**
 * Categorias de conquistas
 */
export type AchievementCategory = 'progress' | 'mastery' | 'consistency' | 'completion'

/**
 * Definição de uma conquista
 */
export interface AchievementDefinition {
  id: string
  title: string
  description: string
  icon: IconName
  category: AchievementCategory
  /** Pontos atribuídos por desbloquear */
  points: number
}

/**
 * Conquista desbloqueada pelo usuário
 */
export interface UnlockedAchievement {
  achievementId: string
  unlockedAt: string
}

/**
 * Estatísticas detalhadas do usuário
 */
export interface UserStats {
  /** Total de exercícios completados */
  totalExercisesCompleted: number
  /** Total de quizzes passados */
  totalQuizzesPassed: number
  /** Total de projetos completados */
  totalProjectsCompleted: number
  /** Total de seções completadas */
  totalSectionsCompleted: number
  /** Tempo total de estudo (em minutos) */
  totalStudyTime: number
  /** Melhor pontuação em quiz */
  bestQuizScore: number
  /** Sequência de dias estudando */
  currentStreak: number
  /** Última data de acesso */
  lastAccessDate: string
}
