<script setup lang="ts">
import { ref } from 'vue'
import { useProgressStore } from '../../stores/progressStore'
import { useModalShortcuts, useFocusTrap } from '../../composables'
import AppIcon from '@/components/common/AppIcon.vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const progressStore = useProgressStore()
const showConfirmReset = ref(false)
const showImportConfirm = ref(false)
const importData = ref('')
const importError = ref('')
const statusMessage = ref('')
const modalRef = ref<HTMLElement | null>(null)

useModalShortcuts(
  () => props.isOpen,
  () => emit('close')
)

useFocusTrap(modalRef, () => props.isOpen)

const resetProgress = () => {
  progressStore.resetProgress()
  showConfirmReset.value = false
  statusMessage.value = 'Progresso apagado.'
}

const exportProgress = () => {
  const data = progressStore.exportProgress()
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `vue-na-pratica-progresso-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  statusMessage.value = 'Arquivo exportado.'
}

const handleImportFile = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  statusMessage.value = ''
  importError.value = ''
  const reader = new FileReader()
  reader.onload = (e) => {
    importData.value = e.target?.result as string
    showImportConfirm.value = true
  }
  reader.readAsText(file)
  input.value = ''
}

const confirmImport = () => {
  const success = progressStore.importProgress(importData.value)

  if (success) {
    showImportConfirm.value = false
    importData.value = ''
    importError.value = ''
    statusMessage.value = 'Progresso importado.'
  } else {
    importError.value = 'Arquivo inválido. Selecione um backup exportado por este site.'
  }
}

const closeModal = () => {
  showConfirmReset.value = false
  showImportConfirm.value = false
  importError.value = ''
  statusMessage.value = ''
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      @click.self="closeModal"
    >
      <div ref="modalRef" class="modal-content">
        <div class="modal-header">
          <h2 id="modal-title">Configurações</h2>
          <button
            type="button"
            class="close-btn"
            aria-label="Fechar configurações"
            @click="closeModal"
          >
            <AppIcon name="x" :size="18" />
          </button>
        </div>

        <div class="modal-body">
          <p v-if="statusMessage" class="status-banner" role="status">
            <AppIcon name="check" :size="16" />
            <span>{{ statusMessage }}</span>
          </p>

          <section class="settings-section">
            <h3>Progresso</h3>
            <dl class="progress-summary">
              <div class="summary-row">
                <dt>Total</dt>
                <dd class="tabular-nums">{{ progressStore.overallProgress }}%</dd>
              </div>
              <div class="summary-row">
                <dt>Seções concluídas</dt>
                <dd class="tabular-nums">{{ progressStore.progress.stats.totalSectionsCompleted }}</dd>
              </div>
            </dl>
          </section>

          <section class="settings-section">
            <h3>Backup</h3>
            <p class="section-note">
              Salve o progresso em JSON ou restaure um arquivo anterior.
            </p>

            <div class="button-group">
              <button type="button" class="btn btn-primary btn-sm" @click="exportProgress">
                <AppIcon name="download" :size="15" />
                <span>Exportar JSON</span>
              </button>

              <label class="btn btn-secondary btn-sm file-label">
                <AppIcon name="upload" :size="15" />
                <span>Importar JSON</span>
                <input
                  type="file"
                  accept=".json"
                  class="sr-only"
                  @change="handleImportFile"
                >
              </label>
            </div>

            <div v-if="showImportConfirm" class="confirm-box">
              <p class="warning-text">
                Importar substitui o progresso atual neste navegador.
              </p>
              <p v-if="importError" class="error-text">
                {{ importError }}
              </p>
              <div class="confirm-buttons">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  @click="showImportConfirm = false"
                >
                  Cancelar
                </button>
                <button type="button" class="btn btn-primary btn-sm" @click="confirmImport">
                  Confirmar importação
                </button>
              </div>
            </div>
          </section>

          <section class="settings-section">
            <h3>Resetar progresso</h3>
            <p class="section-note">
              Remove todo o progresso salvo neste navegador.
            </p>

            <div v-if="!showConfirmReset">
              <button
                type="button"
                class="btn btn-danger btn-sm"
                @click="showConfirmReset = true"
              >
                <AppIcon name="trash" :size="15" />
                <span>Resetar progresso</span>
              </button>
            </div>

            <div v-else class="confirm-box confirm-danger">
              <p class="warning-text">
                Essa ação não pode ser desfeita. Apagar o progresso?
              </p>
              <div class="confirm-buttons">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  @click="showConfirmReset = false"
                >
                  Cancelar
                </button>
                <button type="button" class="btn btn-danger btn-sm" @click="resetProgress">
                  Apagar tudo
                </button>
              </div>
            </div>
          </section>

          <section class="settings-section">
            <h3>Atalhos</h3>
            <ul class="shortcuts-list">
              <li><kbd>/</kbd> Focar busca no rail</li>
              <li><kbd>Ctrl</kbd> + <kbd>Enter</kbd> Executar código</li>
              <li><kbd>←</kbd> / <kbd>→</kbd> Trocar de seção</li>
              <li><kbd>Esc</kbd> Fechar modal ou drawer</li>
            </ul>
          </section>

          <section class="settings-section">
            <h3>Sobre</h3>
            <p class="section-note">
              Vue na Prática — plataforma pessoal de estudos de Vue 3. Sem conta e sem servidor.
            </p>
          </section>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-md);
  z-index: 1000;
}

.modal-content {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}

.modal-header h2 {
  font-size: var(--font-size-lg);
  margin: 0;
}

.close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: none;
  border: 1px solid transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
}

.close-btn:hover {
  color: var(--color-text-primary);
  background-color: var(--color-bg-tertiary);
}

.modal-body {
  padding: var(--spacing-lg);
}

.status-banner {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  background-color: var(--color-accent-subtle);
  color: var(--color-accent);
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.settings-section {
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}

.settings-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.settings-section h3 {
  font-size: var(--font-size-sm);
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}

.section-note {
  margin-bottom: var(--spacing-md);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.progress-summary {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: var(--font-size-sm);
}

.summary-row dt {
  color: var(--color-text-secondary);
}

.summary-row dd {
  font-weight: 600;
  color: var(--color-text-primary);
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.file-label {
  cursor: pointer;
}

.confirm-box {
  margin-top: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--color-bg-tertiary);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
}

.confirm-danger {
  background-color: var(--color-error-bg);
  border-color: var(--color-error);
}

.warning-text {
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-sm);
}

.error-text {
  color: var(--color-error);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-sm);
}

.confirm-buttons {
  display: flex;
  gap: var(--spacing-sm);
}

.shortcuts-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

kbd {
  display: inline-block;
  min-width: 1.5rem;
  text-align: center;
  background-color: var(--color-bg-tertiary);
  padding: 0.1rem 0.4rem;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
</style>
