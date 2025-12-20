/**
 * useFocusTrap - Composable para gerenciar focus trap em modais
 *
 * Mantém o foco dentro do modal quando aberto, melhorando acessibilidade
 */
import { onUnmounted, watch } from 'vue'

export function useFocusTrap(containerRef: { value: HTMLElement | null }, isActive: () => boolean) {
  let previousActiveElement: HTMLElement | null = null

  const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
    const selectors = [
      'button:not([disabled])',
      'a[href]',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ]

    return Array.from(container.querySelectorAll(selectors.join(','))) as HTMLElement[]
  }

  const handleKeydown = (event: KeyboardEvent) => {
    if (!isActive() || event.key !== 'Tab' || !containerRef.value) {
      return
    }

    const focusableElements = getFocusableElements(containerRef.value)
    if (focusableElements.length === 0) return

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    // Tab + Shift: volta para o último elemento se estiver no primeiro
    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      }
    }
    // Tab: volta para o primeiro elemento se estiver no último
    else {
      if (document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }
  }

  const activate = () => {
    if (!containerRef.value) return

    // Salva o elemento com foco anterior
    previousActiveElement = document.activeElement as HTMLElement

    // Foca no primeiro elemento focável
    const focusableElements = getFocusableElements(containerRef.value)
    if (focusableElements.length > 0) {
      // Aguarda um frame para garantir que o modal está renderizado
      requestAnimationFrame(() => {
        focusableElements[0]?.focus()
      })
    }

    document.addEventListener('keydown', handleKeydown)
  }

  const deactivate = () => {
    document.removeEventListener('keydown', handleKeydown)

    // Restaura o foco anterior
    if (previousActiveElement) {
      previousActiveElement.focus()
      previousActiveElement = null
    }
  }

  // Watch para ativar/desativar baseado no estado
  watch(
    () => isActive(),
    (active) => {
      if (active) {
        activate()
      } else {
        deactivate()
      }
    },
    { immediate: true }
  )

  onUnmounted(() => {
    deactivate()
  })

  return {
    activate,
    deactivate,
  }
}
