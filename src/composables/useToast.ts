/**
 * Composable: useToast
 *
 * Sistema de notificações toast (mensagens temporárias).
 *
 * CONCEITOS DEMONSTRADOS:
 * - Estado global compartilhado entre componentes
 * - Padrão de fila (queue) para gerenciar toasts
 * - Tipos genéricos para diferentes tipos de toast
 *
 * EXEMPLO DE USO:
 * ```ts
 * const { showSuccess, showError } = useToast()
 *
 * showSuccess('Código executado com sucesso!')
 * showError('Erro ao executar código')
 * ```
 */

import { ref, readonly, type DeepReadonly, type Ref } from 'vue'
import type { IconName } from '@/types'

/**
 * Tipos de toast disponíveis
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info'

/**
 * Estrutura de um toast
 */
export interface Toast {
  id: number
  type: ToastType
  message: string
  duration: number
}

/**
 * Configuração padrão de duração por tipo (ms)
 */
const DEFAULT_DURATIONS: Record<ToastType, number> = {
  success: 3000,
  error: 5000,
  warning: 4000,
  info: 3000,
}

/**
 * Ícones por tipo de toast
 */
export const TOAST_ICONS: Record<ToastType, IconName> = {
  success: 'check',
  error: 'x',
  warning: 'alert',
  info: 'info',
}

// ============================================
// ESTADO GLOBAL
// ============================================

/**
 * Lista de toasts ativos
 *
 * Usando ref fora da função para estado global (Singleton)
 */
const toasts: Ref<Toast[]> = ref([])

/**
 * Contador para IDs únicos
 */
let toastIdCounter = 0

/**
 * Composable para notificações toast
 */
export function useToast() {
  // ============================================
  // FUNÇÕES PRINCIPAIS
  // ============================================

  /**
   * Adiciona um novo toast
   *
   * @param type - Tipo do toast
   * @param message - Mensagem a exibir
   * @param duration - Duração em ms (opcional)
   * @returns ID do toast criado
   */
  function addToast(type: ToastType, message: string, duration?: number): number {
    const id = ++toastIdCounter
    const finalDuration = duration ?? DEFAULT_DURATIONS[type]

    const toast: Toast = {
      id,
      type,
      message,
      duration: finalDuration,
    }

    // Adiciona ao array
    toasts.value.push(toast)

    // Remove automaticamente após a duração
    setTimeout(() => {
      removeToast(id)
    }, finalDuration)

    return id
  }

  /**
   * Remove um toast pelo ID
   */
  function removeToast(id: number): void {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  /**
   * Remove todos os toasts
   */
  function clearAllToasts(): void {
    toasts.value = []
  }

  // ============================================
  // HELPERS (Atalhos por tipo)
  // ============================================

  /**
   * Mostra toast de sucesso
   */
  function showSuccess(message: string, duration?: number): number {
    return addToast('success', message, duration)
  }

  /**
   * Mostra toast de erro
   */
  function showError(message: string, duration?: number): number {
    return addToast('error', message, duration)
  }

  /**
   * Mostra toast de aviso
   */
  function showWarning(message: string, duration?: number): number {
    return addToast('warning', message, duration)
  }

  /**
   * Mostra toast de informação
   */
  function showInfo(message: string, duration?: number): number {
    return addToast('info', message, duration)
  }

  // ============================================
  // RETORNO
  // ============================================

  return {
    /**
     * Lista de toasts (readonly para evitar mutação externa)
     *
     * CONCEITO - readonly:
     * Previne que código externo modifique o estado diretamente
     */
    toasts: readonly(toasts) as DeepReadonly<Ref<Toast[]>>,

    // Funções principais
    addToast,
    removeToast,
    clearAllToasts,

    // Helpers
    showSuccess,
    showError,
    showWarning,
    showInfo,
  }
}
