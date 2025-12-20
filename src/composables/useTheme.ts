/**
 * Composable: useTheme
 *
 * CONCEITO IMPORTANTE - Composables:
 * Composables são funções que encapsulam lógica reativa reutilizável.
 * É o padrão recomendado no Vue 3 para compartilhar lógica entre componentes.
 *
 * QUANDO USAR COMPOSABLES:
 * - Lógica usada em múltiplos componentes
 * - Lógica complexa que você quer isolar
 * - Funcionalidades que precisam de estado reativo
 *
 * NOMENCLATURA:
 * - Sempre começam com "use" (useTheme, useUser, useFetch)
 * - Retornam um objeto com estados e funções
 *
 * EXEMPLO DE USO:
 * ```vue
 * <script setup>
 * import { useTheme } from '@/composables/useTheme'
 *
 * const { theme, isDark, toggleTheme } = useTheme()
 * </script>
 *
 * <template>
 *   <button @click="toggleTheme">
 *     {{ isDark ? '🌙' : '☀️' }}
 *   </button>
 * </template>
 * ```
 */

import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { Theme } from '@/types'
import { STORAGE_KEYS } from '@/config'

/**
 * Estado global do tema
 *
 * Definido fora da função para ser compartilhado
 * entre todas as instâncias do composable (Singleton Pattern)
 */
const theme = ref<Theme>('dark')
const isTransitioning = ref(false)

/**
 * Composable para gerenciamento de tema claro/escuro
 *
 * @returns Objeto com estado e funções do tema
 */
export function useTheme() {
  // ============================================
  // COMPUTED PROPERTIES
  // ============================================

  /**
   * Computed que retorna true se o tema atual é escuro
   *
   * Computed é como uma variável calculada que:
   * - Atualiza automaticamente quando suas dependências mudam
   * - É "cached" (não recalcula se nada mudou)
   */
  const isDark = computed(() => theme.value === 'dark')

  /**
   * Ícone do tema atual
   */
  const themeIcon = computed(() => (isDark.value ? '🌙' : '☀️'))

  /**
   * Label para acessibilidade
   */
  const themeLabel = computed(() =>
    isDark.value ? 'Mudar para tema claro' : 'Mudar para tema escuro'
  )

  // ============================================
  // FUNÇÕES
  // ============================================

  /**
   * Alterna entre tema claro e escuro
   */
  function toggleTheme(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  /**
   * Define um tema específico
   */
  function setTheme(newTheme: Theme): void {
    theme.value = newTheme
  }

  /**
   * Aplica o tema no documento HTML com transição suave
   *
   * Adiciona uma classe no <html> para o CSS aplicar as cores certas
   */
  function applyTheme(currentTheme: Theme): void {
    const root = document.documentElement

    // Ativa transição suave
    isTransitioning.value = true
    root.classList.add('theme-transitioning')

    // Remove classes antigas
    root.classList.remove('theme-dark', 'theme-light')

    // Adiciona nova classe
    root.classList.add(`theme-${currentTheme}`)

    // Atualiza meta theme-color (para navegadores mobile)
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', currentTheme === 'dark' ? '#0f0f1a' : '#ffffff')
    }

    // Remove classe de transição após completar
    setTimeout(() => {
      root.classList.remove('theme-transitioning')
      isTransitioning.value = false
    }, 300)
  }

  /**
   * Carrega tema salvo do localStorage ou detecta preferência do sistema
   */
  function loadSavedTheme(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null

      if (saved && (saved === 'dark' || saved === 'light')) {
        theme.value = saved
      } else {
        // Detecta preferência do sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        theme.value = prefersDark ? 'dark' : 'light'
      }
    } catch {
      // Se localStorage não disponível, usa dark como padrão
      theme.value = 'dark'
    }
  }

  /**
   * Listener para mudanças na preferência do sistema
   */
  function setupSystemThemeListener(): () => void {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (e: MediaQueryListEvent) => {
      // Só atualiza se não houver preferência salva
      const saved = localStorage.getItem(STORAGE_KEYS.THEME)
      if (!saved) {
        theme.value = e.matches ? 'dark' : 'light'
      }
    }

    // Adiciona listener
    mediaQuery.addEventListener('change', handleChange)

    // Retorna função para limpar
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }

  // ============================================
  // WATCHERS E LIFECYCLE
  // ============================================

  /**
   * Watch: Observa mudanças no tema
   *
   * Sempre que `theme` mudar, executa a função callback.
   * Útil para efeitos colaterais como salvar no localStorage.
   */
  watch(
    theme,
    (newTheme) => {
      // Salva no localStorage
      localStorage.setItem(STORAGE_KEYS.THEME, newTheme)

      // Aplica no documento
      applyTheme(newTheme)
    },
    { immediate: false } // Não executa imediatamente, só em mudanças
  )

  /**
   * onMounted: Executa quando o componente é montado
   *
   * Carrega o tema salvo assim que o composable é usado.
   */
  let cleanupListener: (() => void) | null = null

  onMounted(() => {
    loadSavedTheme()
    applyTheme(theme.value)
    cleanupListener = setupSystemThemeListener()
  })

  /**
   * onUnmounted: Limpa listeners quando o componente é desmontado
   */
  onUnmounted(() => {
    if (cleanupListener) {
      cleanupListener()
    }
  })

  // ============================================
  // RETORNO PÚBLICO
  // ============================================

  /**
   * Retorna apenas o que deve ser acessível externamente
   *
   * Isso é chamado de "encapsulamento" - esconde detalhes internos
   * e expõe uma API limpa e clara.
   */
  return {
    // Estado
    theme,
    isDark,
    themeIcon,
    themeLabel,
    isTransitioning,

    // Funções
    toggleTheme,
    setTheme,
  }
}
