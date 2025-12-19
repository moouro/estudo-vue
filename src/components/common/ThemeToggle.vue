<script setup lang="ts">
/**
 * Componente: ThemeToggle
 *
 * Botão para alternar entre tema claro e escuro.
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Composables: Usa useTheme para gerenciamento de estado
 * 2. Computed: Propriedades calculadas para ícone e label
 * 3. Acessibilidade: aria-label dinâmico
 */
import { useTheme } from '@/composables'

const { isDark, themeIcon, themeLabel, toggleTheme } = useTheme()
</script>

<template>
  <button
    class="theme-toggle"
    :aria-label="themeLabel"
    :title="themeLabel"
    @click="toggleTheme"
  >
    <!--
      TRANSIÇÃO CSS:
      O ícone rotaciona quando muda de tema,
      criando uma animação suave
    -->
    <span class="theme-icon" :class="{ 'is-dark': isDark }">
      {{ themeIcon }}
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: var(--radius-md);
  background-color: var(--color-bg-tertiary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.theme-toggle:hover {
  background-color: var(--color-bg-hover);
  transform: scale(1.05);
}

.theme-toggle:active {
  transform: scale(0.95);
}

.theme-icon {
  font-size: 1.25rem;
  transition: transform var(--transition-base);
}

.theme-icon.is-dark {
  transform: rotate(0deg);
}

.theme-icon:not(.is-dark) {
  transform: rotate(180deg);
}
</style>
