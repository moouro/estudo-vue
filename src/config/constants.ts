/**
 * Constantes da Aplicação
 *
 * Centraliza valores "mágicos" que são usados em vários lugares.
 *
 * CONCEITO IMPORTANTE - Evitar "Magic Numbers/Strings":
 * Ao invés de usar valores hardcoded como 70 ou 'vue-learning-progress',
 * definimos constantes com nomes descritivos.
 *
 * ANTES:
 * if (score >= 70) { ... }
 * localStorage.getItem('vue-learning-progress')
 *
 * DEPOIS:
 * if (score >= QUIZ_PASSING_SCORE) { ... }
 * localStorage.getItem(STORAGE_KEYS.PROGRESS)
 */

/**
 * Chaves usadas no LocalStorage
 *
 * Centralizar evita erros de digitação e facilita manutenção.
 */
export const STORAGE_KEYS = {
  /** Progresso do usuário nos módulos */
  PROGRESS: 'vue-learning-progress',
  /** Preferência de tema (claro/escuro) */
  THEME: 'vue-learning-theme',
  /** Configurações do usuário */
  SETTINGS: 'vue-learning-settings',
} as const

/**
 * Configurações do Quiz
 */
export const QUIZ_CONFIG = {
  /** Porcentagem mínima para passar no quiz */
  PASSING_SCORE: 70,
  /** Tempo para avançar automaticamente após resposta (ms) */
  AUTO_ADVANCE_DELAY: 1500,
} as const

/**
 * Configurações do Editor de Código
 */
export const EDITOR_CONFIG = {
  /** Tempo máximo de execução do código (ms) */
  EXECUTION_TIMEOUT: 5000,
  /** Tamanho máximo do output (caracteres) */
  MAX_OUTPUT_LENGTH: 10000,
  /** Quantidade de espaços para indentação */
  TAB_SIZE: 2,
} as const

/**
 * Configurações de Animação
 */
export const ANIMATION_CONFIG = {
  /** Duração de animações rápidas (ms) */
  FAST: 150,
  /** Duração de animações normais (ms) */
  BASE: 250,
  /** Duração de animações lentas (ms) */
  SLOW: 350,
} as const

/**
 * Configurações de Layout
 */
export const LAYOUT_CONFIG = {
  /** Largura da sidebar (px) */
  SIDEBAR_WIDTH: 280,
  /** Altura do header (px) */
  HEADER_HEIGHT: 64,
  /** Largura máxima do conteúdo (px) */
  CONTENT_MAX_WIDTH: 1200,
  /** Breakpoint para mobile (px) */
  MOBILE_BREAKPOINT: 768,
} as const

/**
 * Mensagens da aplicação
 *
 * Centralizar mensagens facilita:
 * - Tradução para outros idiomas
 * - Consistência no tom de voz
 * - Fácil modificação
 */
export const MESSAGES = {
  success: {
    exerciseComplete: '🎉 Exercício concluído com sucesso!',
    quizPassed: '🎉 Parabéns! Você passou no quiz!',
    sectionComplete: '✅ Seção concluída!',
    codeSaved: '💾 Código salvo!',
  },
  error: {
    codeExecution: '❌ Erro ao executar o código',
    timeout: '⏱️ Tempo de execução excedido',
    notFound: '🔍 Não encontrado',
  },
  info: {
    loading: 'Carregando...',
    noProgress: 'Nenhum progresso registrado',
  },
} as const

/**
 * Type helper para garantir que as chaves são válidas
 *
 * Isso é útil para TypeScript inferir os tipos corretamente.
 */
export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]
