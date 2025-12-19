<script setup lang="ts">
import { ref } from 'vue'
import { useProgressStore } from '../../stores/progressStore'

// Props são usadas diretamente no template (isOpen)
defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const progressStore = useProgressStore()
const showConfirmReset = ref(false)

const resetProgress = () => {
  progressStore.resetProgress()
  showConfirmReset.value = false
  emit('close')
}

const closeModal = () => {
  showConfirmReset.value = false
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>⚙️ Configurações</h2>
          <button class="close-btn" @click="closeModal">
            ✕
          </button>
        </div>

        <div class="modal-body">
          <section class="settings-section">
            <h3>📊 Seu Progresso</h3>
            <p class="progress-info">
              Progresso total: <strong>{{ progressStore.overallProgress }}%</strong>
            </p>

            <div v-if="!showConfirmReset">
              <button class="btn btn-secondary" @click="showConfirmReset = true">
                🗑️ Resetar Progresso
              </button>
            </div>

            <div v-else class="confirm-reset">
              <p class="warning-text">
                ⚠️ Tem certeza? Isso apagará todo seu progresso!
              </p>
              <div class="confirm-buttons">
                <button class="btn btn-secondary" @click="showConfirmReset = false">
                  Cancelar
                </button>
                <button class="btn btn-danger" @click="resetProgress">
                  Sim, Resetar
                </button>
              </div>
            </div>
          </section>

          <section class="settings-section">
            <h3>ℹ️ Sobre</h3>
            <p>Vue Learning Platform v1.0</p>
            <p class="text-muted">
              Plataforma de ensino interativa para JavaScript, TypeScript e Vue 3.
            </p>
          </section>

          <section class="settings-section">
            <h3>⌨️ Atalhos</h3>
            <ul class="shortcuts-list">
              <li><kbd>Ctrl</kbd> + <kbd>Enter</kbd> - Executar código</li>
              <li><kbd>Tab</kbd> - Indentar código</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.modal-content {
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-bg-tertiary);
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow: auto;
  animation: slideUp 0.3s ease;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--color-bg-tertiary);
}

.modal-header h2 {
  font-size: var(--font-size-xl);
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: var(--spacing-xs);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.close-btn:hover {
  color: var(--color-text-primary);
  background-color: var(--color-bg-tertiary);
}

.modal-body {
  padding: var(--spacing-lg);
}

.settings-section {
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-bg-tertiary);
}

.settings-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.settings-section h3 {
  font-size: var(--font-size-md);
  margin-bottom: var(--spacing-md);
  color: var(--color-text-primary);
}

.progress-info {
  margin-bottom: var(--spacing-md);
}

.confirm-reset {
  padding: var(--spacing-md);
  background-color: rgba(239, 68, 68, 0.1);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-error);
}

.warning-text {
  color: var(--color-error);
  margin-bottom: var(--spacing-md);
}

.confirm-buttons {
  display: flex;
  gap: var(--spacing-md);
}

.btn-danger {
  background-color: var(--color-error);
  color: white;
  border: none;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 500;
}

.btn-danger:hover {
  background-color: #dc2626;
}

.text-muted {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.shortcuts-list {
  list-style: none;
  padding: 0;
}

.shortcuts-list li {
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

kbd {
  background-color: var(--color-bg-tertiary);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  border: 1px solid var(--color-bg-primary);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
