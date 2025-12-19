<script setup lang="ts">
/**
 * AppHeader - Barra superior da aplicação
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Computed: Título dinâmico baseado na rota
 * 2. Composables: Usa useTheme e useNavigation
 * 3. Configuração centralizada: MODULE_PAGE_TITLES
 */
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import SettingsModal from '@/components/common/SettingsModal.vue'
import ThemeToggle from '@/components/common/ThemeToggle.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { MODULE_PAGE_TITLES } from '@/config'

const route = useRoute()
const showSettings = ref(false)

/**
 * Título da página baseado na rota atual
 *
 * Usa configuração centralizada ao invés de hardcoded
 */
const pageTitle = computed(() => {
  if (route.path === '/') return 'Bem-vindo!'

  const moduleId = route.params.moduleId as string

  // Usa configuração centralizada
  return MODULE_PAGE_TITLES[moduleId] || 'Vue Learning Platform'
})

/**
 * Mostra breadcrumb apenas em rotas aninhadas
 */
const showBreadcrumb = computed(() => {
  return route.params.moduleId && (route.params.sectionId || route.name === 'Quiz')
})

const openSettings = () => {
  showSettings.value = true
}

const closeSettings = () => {
  showSettings.value = false
}
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <div class="header-left">
        <h1 class="page-title">
          {{ pageTitle }}
        </h1>
        <Breadcrumb v-if="showBreadcrumb" />
      </div>
      <div class="header-actions">
        <!-- Toggle de Tema -->
        <ThemeToggle />

        <!-- Botão de Configurações -->
        <button class="btn btn-secondary btn-sm" @click="openSettings">
          <span>⚙️</span>
          <span class="btn-text">Configurações</span>
        </button>
      </div>
    </div>
  </header>

  <SettingsModal :is-open="showSettings" @close="closeSettings" />
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: var(--sidebar-width);
  right: 0;
  height: var(--header-height);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-bg-tertiary);
  z-index: 50;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 var(--spacing-xl);
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.page-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

@media (max-width: 768px) {
  .app-header {
    left: 0;
  }
}
</style>

