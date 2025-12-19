<script setup lang="ts">
/**
 * App.vue - Componente Raiz
 *
 * Este é o componente principal da aplicação.
 * Todos os outros componentes são renderizados dentro dele.
 *
 * ESTRUTURA DO LAYOUT:
 * ┌─────────────────────────────────────┐
 * │ AppSidebar │     AppHeader          │
 * │            ├────────────────────────│
 * │            │                        │
 * │            │     RouterView         │
 * │            │     (conteúdo)         │
 * │            │                        │
 * └─────────────────────────────────────┘
 *
 * COMPONENTES:
 * - AppSidebar: Navegação lateral fixa
 * - AppHeader: Barra superior com título e ações
 * - RouterView: Onde as páginas são renderizadas
 * - ToastContainer: Notificações toast (via Teleport)
 */
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'
import { useTheme } from '@/composables'

// Inicializa o tema ao montar o app
const { theme } = useTheme()

onMounted(() => {
  // Aplica classe de tema no HTML (já feito pelo composable)
  document.documentElement.classList.add(`theme-${theme.value}`)
})
</script>

<template>
  <div class="app-layout">
    <!-- Sidebar: Navegação lateral -->
    <AppSidebar />

    <!-- Área principal -->
    <div class="main-content">
      <!-- Header: Barra superior -->
      <AppHeader />

      <!-- Conteúdo da página atual -->
      <main class="page-content">
        <!--
          ROUTER-VIEW:
          Componente especial do Vue Router que renderiza
          o componente da rota atual.

          Quando a URL muda, o componente aqui muda também.
        -->
        <RouterView />
      </main>
    </div>

    <!-- Container de Toasts (renderizado via Teleport no body) -->
    <ToastContainer />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: var(--sidebar-width);
  transition: margin-left var(--transition-base);
}

.page-content {
  flex: 1;
  padding: var(--spacing-xl);
  padding-top: calc(var(--header-height) + var(--spacing-xl));
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }
}
</style>
