<script setup lang="ts">
/**
 * Componente: ToastContainer
 *
 * Container para exibir notificações toast.
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Teleport: Renderiza conteúdo fora da hierarquia do componente
 * 2. TransitionGroup: Anima listas dinâmicas
 * 3. Composables: Usa useToast para estado compartilhado
 *
 * COMO USAR:
 * 1. Adicione <ToastContainer /> no App.vue
 * 2. Use useToast() em qualquer componente para mostrar toasts
 *
 * @example
 * // Em qualquer componente:
 * // import { useToast } from '@/composables'
 * // const { showSuccess } = useToast()
 * // showSuccess('Operação realizada!')
 */
import { useToast, TOAST_ICONS } from '@/composables'
import AppIcon from '@/components/common/AppIcon.vue'

// Usa o composable para acessar os toasts
const { toasts, removeToast } = useToast()
</script>

<template>
  <!--
    TELEPORT:
    Renderiza o conteúdo diretamente no <body>
    Isso evita problemas de z-index e overflow
  -->
  <Teleport to="body">
    <div class="toast-container" aria-live="polite">
      <!--
        TRANSITION-GROUP:
        Anima itens quando são adicionados ou removidos de uma lista
        - name: Prefixo das classes CSS de animação
        - tag: Elemento wrapper (div por padrão)
      -->
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="toast"
          :class="[`toast-${toast.type}`]"
          role="alert"
        >
          <span class="toast-icon">
            <AppIcon :name="TOAST_ICONS[toast.type]" :size="18" />
          </span>
          <span class="toast-message">{{ toast.message }}</span>
          <button
            type="button"
            class="toast-close"
            aria-label="Fechar notificação"
            @click="removeToast(toast.id)"
          >
            <AppIcon name="x" :size="16" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: var(--spacing-lg);
  right: var(--spacing-lg);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  max-width: 400px;
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  color: var(--color-text-primary);
  min-width: 280px;
}

.toast-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.toast-message {
  flex: 1;
  font-size: var(--font-size-sm);
}

.toast-close {
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}

.toast-close:hover {
  opacity: 1;
}

/* Cores por tipo */
.toast-success {
  border-left: 4px solid var(--color-success);
  background-color: var(--color-success-bg);
}

.toast-error {
  border-left: 4px solid var(--color-error);
  background-color: var(--color-error-bg);
}

.toast-warning {
  border-left: 4px solid var(--color-warning);
  background-color: var(--color-warning-bg);
}

.toast-info {
  border-left: 4px solid var(--color-info);
  background-color: var(--color-info-bg);
}

/*
  ANIMAÇÕES DO TRANSITION-GROUP:

  Vue adiciona automaticamente estas classes:
  - .toast-enter-from: Estado inicial ao entrar
  - .toast-enter-active: Durante a animação de entrada
  - .toast-enter-to: Estado final ao entrar
  - .toast-leave-from: Estado inicial ao sair
  - .toast-leave-active: Durante a animação de saída
  - .toast-leave-to: Estado final ao sair
*/
.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-enter-active {
  transition: all var(--transition-base);
}

.toast-enter-to {
  opacity: 1;
  transform: translateX(0);
}

.toast-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.toast-leave-active {
  transition: all var(--transition-base);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

/* Move animation for remaining items */
.toast-move {
  transition: transform var(--transition-base);
}

@media (max-width: 480px) {
  .toast-container {
    left: var(--spacing-md);
    right: var(--spacing-md);
    max-width: none;
  }

  .toast {
    min-width: auto;
  }
}
</style>
