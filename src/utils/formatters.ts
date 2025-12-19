/**
 * Utilitários de Formatação
 *
 * Funções puras para formatar dados para exibição.
 *
 * CONCEITO - FUNÇÕES PURAS:
 * Uma função pura:
 * 1. Sempre retorna o mesmo resultado para as mesmas entradas
 * 2. Não causa efeitos colaterais (não modifica estado externo)
 * 3. Não depende de estado externo mutável
 *
 * Vantagens:
 * - Fáceis de testar
 * - Previsíveis
 * - Podem ser reutilizadas em qualquer lugar
 */

/**
 * Formata porcentagem com símbolo
 *
 * @example
 * formatPercent(75) // "75%"
 * formatPercent(33.333) // "33%"
 */
export function formatPercent(value: number): string {
  return `${Math.round(value)}%`
}

/**
 * Formata data para exibição em português
 *
 * @example
 * formatDate('2024-01-15T10:30:00') // "15/01/2024"
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}

/**
 * Formata data e hora
 *
 * @example
 * formatDateTime('2024-01-15T10:30:00') // "15/01/2024 10:30"
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Formata tempo relativo (há X minutos, etc)
 *
 * @example
 * formatRelativeTime('2024-01-15T10:30:00') // "há 2 horas"
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'agora mesmo'
  if (diffMins < 60) return `há ${diffMins} minuto${diffMins > 1 ? 's' : ''}`
  if (diffHours < 24) return `há ${diffHours} hora${diffHours > 1 ? 's' : ''}`
  if (diffDays < 30) return `há ${diffDays} dia${diffDays > 1 ? 's' : ''}`
  return formatDate(dateString)
}

/**
 * Formata número com separador de milhares
 *
 * @example
 * formatNumber(1234567) // "1.234.567"
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('pt-BR')
}

/**
 * Trunca texto com reticências
 *
 * @example
 * truncateText('Texto muito longo aqui', 10) // "Texto muit..."
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Formata duração em milissegundos para texto legível
 *
 * @example
 * formatDuration(65000) // "1m 5s"
 * formatDuration(3600000) // "1h 0m"
 */
export function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`
  }
  return `${seconds}s`
}

/**
 * Capitaliza primeira letra
 *
 * @example
 * capitalize('javascript') // "Javascript"
 */
export function capitalize(text: string): string {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Converte texto para slug (URL-friendly)
 *
 * @example
 * slugify('Variáveis e Tipos') // "variaveis-e-tipos"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD') // Normaliza caracteres especiais
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9]+/g, '-') // Substitui não-alfanuméricos por -
    .replace(/^-+|-+$/g, '') // Remove - do início e fim
}
