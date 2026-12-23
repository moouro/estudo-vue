/**
 * useKeyboardShortcuts - Composable para atalhos de teclado
 *
 * Gerencia keyboard shortcuts globais da aplicação
 */
import { onMounted, onUnmounted } from 'vue'

export function useKeyboardShortcuts() {
  const shortcuts = new Map<string, () => void>()

  /**
   * Registra um atalho de teclado
   */
  const registerShortcut = (key: string, callback: () => void) => {
    shortcuts.set(key, callback)
  }

  /**
   * Remove um atalho de teclado
   */
  const unregisterShortcut = (key: string) => {
    shortcuts.delete(key)
  }

  /**
   * Handler global de teclado
   */
  const handleKeydown = (event: KeyboardEvent) => {
    // Ignora se estiver digitando em input/textarea ou navegando em abas WAI-ARIA
    const target = event.target as HTMLElement | null
    if (!target) return
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      if (event.key !== 'Escape') {
        return
      }
    }
    if (
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
      (target.getAttribute('role') === 'tab' || target.closest('[role="tablist"]'))
    ) {
      return
    }

    // Cria chave do atalho (ex: "ctrl+s", "alt+n")
    const modifiers = []
    if (event.ctrlKey) modifiers.push('ctrl')
    if (event.altKey) modifiers.push('alt')
    if (event.shiftKey) modifiers.push('shift')
    if (event.metaKey) modifiers.push('meta')

    const key = [...modifiers, event.key.toLowerCase()].join('+')

    // Executa callback se houver
    const callback = shortcuts.get(key)
    if (callback) {
      event.preventDefault()
      callback()
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })

  return {
    registerShortcut,
    unregisterShortcut,
  }
}

/**
 * useSectionNavigation - Atalhos para navegação entre seções
 */
export function useSectionNavigation(
  currentIndex: number,
  totalSections: number,
  onNavigate: (direction: 'prev' | 'next') => void
) {
  const { registerShortcut, unregisterShortcut } = useKeyboardShortcuts()

  onMounted(() => {
    // Seta esquerda - seção anterior
    registerShortcut('arrowleft', () => {
      if (currentIndex > 0) {
        onNavigate('prev')
      }
    })

    // Seta direita - próxima seção
    registerShortcut('arrowright', () => {
      if (currentIndex < totalSections - 1) {
        onNavigate('next')
      }
    })
  })

  onUnmounted(() => {
    unregisterShortcut('arrowleft')
    unregisterShortcut('arrowright')
  })
}

/**
 * useModalShortcuts - Atalhos para modais
 */
export function useModalShortcuts(isOpen: () => boolean, onClose: () => void) {
  const { registerShortcut, unregisterShortcut } = useKeyboardShortcuts()

  onMounted(() => {
    // Esc - fecha modal
    registerShortcut('escape', () => {
      if (isOpen()) {
        onClose()
      }
    })
  })

  onUnmounted(() => {
    unregisterShortcut('escape')
  })
}

/**
 * useCodeEditorShortcuts - Atalhos para editor de código
 */
export function useCodeEditorShortcuts(onRun: () => void) {
  const { registerShortcut, unregisterShortcut } = useKeyboardShortcuts()

  onMounted(() => {
    // Ctrl+Enter - executar código
    registerShortcut('ctrl+enter', onRun)
  })

  onUnmounted(() => {
    unregisterShortcut('ctrl+enter')
  })
}
