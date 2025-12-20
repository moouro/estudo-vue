<script setup lang="ts">
/**
 * AppSidebar - Barra lateral de navegação
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Configuração centralizada: MODULES_CONFIG ao invés de dados locais
 * 2. Composables: useNavigation para navegação
 * 3. Computed: Propriedades derivadas do estado
 *
 * PADRÃO DRY (Don't Repeat Yourself):
 * Antes tínhamos a lista de módulos duplicada aqui e no HomeView.
 * Agora usamos MODULES_CONFIG importado de @/config
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProgressStore } from '@/stores/progressStore'
import { useNavigation } from '@/composables'
import { MODULES_CONFIG } from '@/config'

const route = useRoute()
const progressStore = useProgressStore()
const { goToModule, goHome } = useNavigation()

/**
 * ID do módulo atual (da URL)
 */
const currentModuleId = computed(() => route.params.moduleId as string)

/**
 * Retorna o progresso de um módulo
 */
const getModuleProgress = (moduleId: string) => {
  return progressStore.getModuleProgress(moduleId)?.progress || 0
}

/**
 * Navega para um módulo
 */
const navigateToModule = (moduleId: string) => {
  goToModule(moduleId)
}
</script>

<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="sidebar-header">
      <div
        class="logo"
        role="button"
        tabindex="0"
        @click="goHome"
      >
        <span class="logo-icon">🚀</span>
        <span class="logo-text">Vue Learning</span>
      </div>
    </div>

    <!-- Navegação -->
    <nav class="sidebar-nav">
      <!-- Link para Home -->
      <div class="nav-section">
        <router-link to="/" class="nav-item" :class="{ active: route.path === '/' }">
          <span class="nav-icon">🏠</span>
          <span class="nav-text">Início</span>
        </router-link>
      </div>

      <!-- Lista de Módulos -->
      <div class="nav-section">
        <h3 class="nav-section-title">
          Módulos
        </h3>

        <!--
          Usa MODULES_CONFIG centralizado ao invés de dados locais
          Isso elimina duplicação e facilita manutenção
        -->
        <div
          v-for="module in MODULES_CONFIG"
          :key="module.id"
          class="module-item"
          :class="{ active: currentModuleId === module.id }"
          role="button"
          tabindex="0"
          @click="navigateToModule(module.id)"
          @keydown.enter="navigateToModule(module.id)"
        >
          <div class="module-header">
            <span class="module-icon">{{ module.icon }}</span>
            <span class="module-title">{{ module.title }}</span>
          </div>
          <div class="module-progress">
            <div class="progress-bar">
              <div
                class="progress-bar-fill progress-bar-animated"
                :style="{ width: `${getModuleProgress(module.id)}%` }"
              />
            </div>
            <span class="progress-text">{{ getModuleProgress(module.id) }}%</span>
          </div>
        </div>
      </div>
    </nav>

    <!-- Progresso Total -->
    <div class="sidebar-footer">
      <div class="overall-progress">
        <span class="progress-label">Progresso Total</span>
        <div class="progress-bar">
          <div
            class="progress-bar-fill progress-bar-animated"
            :style="{ width: `${progressStore.overallProgress}%` }"
          />
        </div>
        <span class="progress-value">{{ progressStore.overallProgress }}%</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: var(--sidebar-width);
  height: 100vh;
  background-color: var(--color-bg-secondary);
  border-right: 1px solid var(--color-bg-tertiary);
  display: flex;
  flex-direction: column;
  z-index: 100;
}

.sidebar-header {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--color-bg-tertiary);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-text {
  font-size: var(--font-size-xl);
  font-weight: 700;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
}

.nav-section {
  margin-bottom: var(--spacing-lg);
}

.nav-section-title {
  font-size: var(--font-size-xs);
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-sm);
  padding: 0 var(--spacing-sm);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.nav-item:hover,
.nav-item.active {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.nav-icon {
  font-size: 1.25rem;
}

.module-item {
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  border-radius: var(--radius-md);
  cursor: pointer;
  background-color: var(--color-bg-card);
  border: 1px solid transparent;
  transition: all var(--transition-fast);
}

.module-item:hover {
  border-color: var(--color-primary);
}

.module-item.active {
  border-color: var(--color-primary);
  background-color: var(--color-bg-tertiary);
}

.module-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.module-icon {
  font-size: 1.25rem;
}

.module-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.module-progress {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.module-progress .progress-bar {
  flex: 1;
  height: 4px;
}

.progress-text {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  min-width: 32px;
  text-align: right;
}

.sidebar-footer {
  padding: var(--spacing-lg);
  border-top: 1px solid var(--color-bg-tertiary);
}

.overall-progress {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.progress-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.progress-value {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-primary-light);
  text-align: right;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }
}
</style>
