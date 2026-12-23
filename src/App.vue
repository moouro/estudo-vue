<script setup lang="ts">
/**
 * App.vue - Componente Raiz
 *
 * Layout sem topbar redundante no desktop: o rail lateral (AppSidebar)
 * absorve marca, busca local, navegação, tema e configurações.
 * No mobile (<= 768px), exibe uma barra mínima só para abrir o drawer.
 */
import { RouterView, useRoute } from 'vue-router'
import { ref, watch } from 'vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useTheme } from '@/composables'

useTheme()

const route = useRoute()
const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const closeSidebar = () => {
  isSidebarOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    isSidebarOpen.value = false
  }
)
</script>

<template>
  <div class="app-layout">
    <a href="#main-content" class="skip-link">Pular para o conteúdo principal</a>

    <!-- Barra mínima apenas para mobile -->
    <div class="mobile-bar">
      <button
        type="button"
        class="mobile-menu-btn"
        :aria-expanded="isSidebarOpen"
        aria-controls="app-sidebar"
        aria-label="Abrir navegação"
        @click="toggleSidebar"
      >
        <AppIcon name="menu" :size="20" />
      </button>
      <router-link to="/" class="mobile-brand">
        <span class="mobile-brand-mark" aria-hidden="true" />
        <span>Vue na Prática</span>
      </router-link>
    </div>

    <!-- Rail lateral -->
    <AppSidebar :is-open="isSidebarOpen" @close="closeSidebar" />

    <!-- Área principal -->
    <div class="main-content">
      <main id="main-content" class="page-content" tabindex="-1">
        <RouterView />
      </main>
    </div>

    <ToastContainer />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.mobile-bar {
  display: none;
}

.main-content {
  flex: 1;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-left: var(--sidebar-width);
  transition: margin-left var(--transition-base);
}

.page-content {
  flex: 1;
  padding: var(--spacing-xl);
  outline: none;
}

@media (max-width: 768px) {
  .mobile-bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 56px;
    z-index: 90;
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: 0 var(--spacing-md);
    background-color: var(--color-bg-secondary);
    border-bottom: 1px solid var(--color-border);
  }

  .mobile-menu-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-bg-tertiary);
    color: var(--color-text-primary);
    cursor: pointer;
  }

  .mobile-menu-btn:focus-visible {
    outline: 2px solid var(--color-vue);
    outline-offset: 2px;
  }

  .mobile-brand {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: var(--font-size-md);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--color-text-primary);
    text-decoration: none;
  }

  .mobile-brand-mark {
    width: 8px;
    height: 8px;
    background-color: var(--color-accent);
    border-radius: 2px;
  }

  .main-content {
    margin-left: 0;
  }

  .page-content {
    padding: calc(56px + var(--spacing-md)) var(--spacing-md) var(--spacing-lg);
  }
}
</style>
