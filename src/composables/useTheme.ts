/**
 * Composable: useTheme
 *
 * Gerencia o tema claro/escuro com persistência em localStorage.
 * Nunca segue automaticamente a preferência do sistema: inicia no escuro
 * e só muda quando o usuário aciona o toggle.
 */

import { ref, computed, watch, onMounted } from 'vue'
import type { Theme } from '@/types'
import { STORAGE_KEYS } from '@/config'

const theme = ref<Theme>('dark')
const isTransitioning = ref(false)

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  const themeIcon = computed(() => (isDark.value ? '🌙' : '☀️'))

  const themeLabel = computed(() =>
    isDark.value ? 'Mudar para tema claro' : 'Mudar para tema escuro'
  )

  function toggleTheme(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function setTheme(newTheme: Theme): void {
    theme.value = newTheme
  }

  function applyTheme(currentTheme: Theme): void {
    const root = document.documentElement

    isTransitioning.value = true
    root.classList.add('theme-transitioning')

    root.classList.remove('theme-dark', 'theme-light')
    root.classList.add(`theme-${currentTheme}`)

    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', currentTheme === 'dark' ? '#0f1112' : '#f6f7f6')
    }

    setTimeout(() => {
      root.classList.remove('theme-transitioning')
      isTransitioning.value = false
    }, 300)
  }

  function loadSavedTheme(): void {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) as Theme | null
      theme.value = saved === 'light' || saved === 'dark' ? saved : 'dark'
    } catch {
      theme.value = 'dark'
    }
  }

  watch(
    theme,
    (newTheme) => {
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, newTheme)
      } catch {
        // localStorage indisponível
      }
      applyTheme(newTheme)
    },
    { immediate: false }
  )

  onMounted(() => {
    loadSavedTheme()
    applyTheme(theme.value)
  })

  return {
    theme,
    isDark,
    themeIcon,
    themeLabel,
    isTransitioning,
    toggleTheme,
    setTheme,
  }
}
