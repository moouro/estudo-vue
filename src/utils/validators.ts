/**
 * Utilitários de Validação
 *
 * Funções para validar dados antes de processar.
 *
 * CONCEITO - TYPE GUARDS:
 * Funções que retornam boolean e ajudam TypeScript
 * a entender o tipo de uma variável.
 *
 * @example
 * if (isString(value)) {
 *   // TypeScript sabe que value é string aqui
 *   console.log(value.toUpperCase())
 * }
 */

/**
 * Verifica se é string
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

/**
 * Verifica se é número
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value)
}

/**
 * Verifica se é boolean
 */
export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean'
}

/**
 * Verifica se é array
 */
export function isArray<T = unknown>(value: unknown): value is T[] {
  return Array.isArray(value)
}

/**
 * Verifica se é objeto (não null, não array)
 */
export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Verifica se valor está vazio (null, undefined, string vazia, array vazio)
 */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * Verifica se é email válido
 *
 * NOTA: Validação básica, para produção usar biblioteca especializada
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Verifica se string tem tamanho mínimo
 */
export function hasMinLength(value: string, min: number): boolean {
  return value.length >= min
}

/**
 * Verifica se string tem tamanho máximo
 */
export function hasMaxLength(value: string, max: number): boolean {
  return value.length <= max
}

/**
 * Verifica se número está em um range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max
}

/**
 * Verifica se é um ID válido de módulo
 */
export function isValidModuleId(id: string): boolean {
  const validIds = ['javascript', 'typescript', 'vue-basics', 'vue-ecosystem']
  return validIds.includes(id)
}
