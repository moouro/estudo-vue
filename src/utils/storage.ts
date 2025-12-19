/**
 * Utilitários de Storage
 *
 * Wrapper seguro para localStorage com suporte a JSON.
 *
 * CONCEITO - ERROR HANDLING:
 * localStorage pode falhar em algumas situações:
 * - Navegação anônima
 * - Storage cheio
 * - Cookies desabilitados
 *
 * Por isso, sempre envolvemos em try/catch.
 */

/**
 * Salva valor no localStorage (com serialização JSON)
 *
 * @example
 * setStorageItem('user', { name: 'João', age: 25 })
 */
export function setStorageItem<T>(key: string, value: T): boolean {
  try {
    const serialized = JSON.stringify(value)
    localStorage.setItem(key, serialized)
    return true
  } catch (error) {
    console.warn(`Erro ao salvar no localStorage: ${key}`, error)
    return false
  }
}

/**
 * Recupera valor do localStorage (com deserialização JSON)
 *
 * @example
 * const user = getStorageItem<User>('user')
 * // user é User | null
 */
export function getStorageItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key)
    if (item === null) return null
    return JSON.parse(item) as T
  } catch (error) {
    console.warn(`Erro ao ler do localStorage: ${key}`, error)
    return null
  }
}

/**
 * Recupera valor com fallback padrão
 *
 * @example
 * const theme = getStorageItemOrDefault('theme', 'dark')
 * // theme é sempre string, nunca null
 */
export function getStorageItemOrDefault<T>(key: string, defaultValue: T): T {
  const value = getStorageItem<T>(key)
  return value !== null ? value : defaultValue
}

/**
 * Remove item do localStorage
 */
export function removeStorageItem(key: string): boolean {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.warn(`Erro ao remover do localStorage: ${key}`, error)
    return false
  }
}

/**
 * Limpa todo o localStorage (cuidado!)
 */
export function clearStorage(): boolean {
  try {
    localStorage.clear()
    return true
  } catch (error) {
    console.warn('Erro ao limpar localStorage', error)
    return false
  }
}

/**
 * Verifica se localStorage está disponível
 *
 * Útil para fallback gracioso em navegação anônima
 */
export function isStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__'
    localStorage.setItem(testKey, testKey)
    localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}
