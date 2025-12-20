<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ExerciseValidation } from '../../types'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import { useCodeEditorShortcuts } from '../../composables/useKeyboardShortcuts'

const props = defineProps<{
  initialCode: string
  solution: string
  validation: ExerciseValidation
  hints?: string[]
  isProject?: boolean
}>()

const emit = defineEmits<{
  (e: 'complete'): void
}>()

hljs.registerLanguage('javascript', javascript)

const code = ref(props.initialCode)
const output = ref('')
const isRunning = ref(false)
const isCorrect = ref<boolean | null>(null)
const showHints = ref(false)
const currentHintIndex = ref(0)

const runCode = async () => {
  isRunning.value = true
  output.value = ''
  isCorrect.value = null

  try {
    // Criar sandbox para executar o código
    const logs: string[] = []
    const sandbox = {
      console: {
        log: (...args: unknown[]) => {
          logs.push(args.map(a =>
            typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)
          ).join(' '))
        },
        error: (...args: unknown[]) => {
          logs.push('❌ ' + args.map(a => String(a)).join(' '))
        },
        warn: (...args: unknown[]) => {
          logs.push('⚠️ ' + args.map(a => String(a)).join(' '))
        }
      },
      alert: (msg: string) => logs.push('🔔 Alert: ' + msg),
      prompt: () => 'input simulado',
      confirm: () => true
    }

    // Executar o código em um contexto isolado
    const wrappedCode = `
      (function(console, alert, prompt, confirm) {
        ${code.value}
      })
    `

    const fn = eval(wrappedCode)
    const result = fn(sandbox.console, sandbox.alert, sandbox.prompt, sandbox.confirm)

    if (result !== undefined) {
      logs.push('→ ' + (typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result)))
    }

    output.value = logs.join('\n') || '(sem output)'

    // Validar resultado
    validateResult(logs)

  } catch (error) {
    output.value = `❌ Erro: ${(error as Error).message}`
    isCorrect.value = false
  } finally {
    isRunning.value = false
  }
}

const validateResult = (logs: string[]) => {
  const { validation } = props

  if (validation.type === 'output') {
    const outputText = logs.join('\n').toLowerCase()
    const expected = String(validation.expected).toLowerCase()
    isCorrect.value = outputText.includes(expected)
  } else if (validation.type === 'function' && validation.testCases) {
    // Executar test cases
    try {
      let allPassed = true
      for (const testCase of validation.testCases) {
        const fnMatch = code.value.match(/function\s+(\w+)/)
        if (fnMatch) {
          const fnCode = `${code.value}; ${fnMatch[1]}(${testCase.input.map(i => JSON.stringify(i)).join(', ')})`
          const result = eval(fnCode)
          if (result !== testCase.expected) {
            allPassed = false
            break
          }
        }
      }
      isCorrect.value = allPassed
    } catch {
      isCorrect.value = false
    }
  }

  if (isCorrect.value) {
    emit('complete')
  }
}

const resetCode = () => {
  code.value = props.initialCode
  output.value = ''
  isCorrect.value = null
}

const showSolution = () => {
  code.value = props.solution
}

const nextHint = () => {
  if (props.hints && currentHintIndex.value < props.hints.length - 1) {
    currentHintIndex.value++
  }
}

// Keyboard shortcut Ctrl+Enter para executar código
useCodeEditorShortcuts(runCode)

// Reset quando o código inicial mudar
watch(() => props.initialCode, (newCode) => {
  code.value = newCode
  output.value = ''
  isCorrect.value = null
  currentHintIndex.value = 0
})

// Handle tab key in textarea
const handleTab = (e: KeyboardEvent) => {
  if (e.key === 'Tab') {
    e.preventDefault()
    const target = e.target as HTMLTextAreaElement
    const start = target.selectionStart
    const end = target.selectionEnd
    code.value = code.value.substring(0, start) + '  ' + code.value.substring(end)

    // Move cursor after tab
    setTimeout(() => {
      target.selectionStart = target.selectionEnd = start + 2
    }, 0)
  }
}
</script>

<template>
  <div class="code-editor">
    <div class="editor-container">
      <div class="editor-header">
        <span class="editor-title">📝 Editor de Código</span>
        <div class="editor-actions">
          <button class="action-btn" title="Resetar código" @click="resetCode">
            🔄
          </button>
          <button
            v-if="hints && hints.length"
            class="action-btn"
            title="Mostrar dicas"
            @click="showHints = !showHints"
          >
            💡
          </button>
        </div>
      </div>

      <div class="editor-body">
        <!-- Área de código -->
        <div class="code-area">
          <div class="line-numbers" aria-hidden="true">
            <span v-for="n in code.split('\n').length" :key="n">{{ n }}</span>
          </div>
          <textarea
            v-model="code"
            class="code-input"
            spellcheck="false"
            aria-label="Editor de código JavaScript"
            placeholder="Digite seu código aqui..."
            @keydown="handleTab"
          />
        </div>

        <!-- Dicas -->
        <div v-if="showHints && hints" class="hints-panel" role="complementary" aria-label="Dicas do exercício">
          <div class="hint-header">
            <span>💡 Dica {{ currentHintIndex + 1 }} de {{ hints.length }}</span>
            <button
              v-if="currentHintIndex < hints.length - 1"
              class="btn btn-sm btn-secondary"
              aria-label="Mostrar próxima dica"
              @click="nextHint"
            >
              Próxima dica
            </button>
          </div>
          <p class="hint-text">
            {{ hints[currentHintIndex] }}
          </p>
        </div>
      </div>

      <div class="editor-footer">
        <button
          class="btn btn-primary"
          :disabled="isRunning"
          aria-label="Executar código (Ctrl+Enter)"
          @click="runCode"
        >
          {{ isRunning ? '⏳ Executando...' : '▶️ Executar' }}
        </button>
        <button
          class="btn btn-secondary"
          aria-label="Mostrar solução do exercício"
          @click="showSolution"
        >
          👁️ Ver Solução
        </button>
      </div>
    </div>

    <!-- Output -->
    <div class="output-container" role="log" aria-live="polite" aria-label="Console de saída">
      <div class="output-header">
        <span class="output-title">📤 Saída</span>
        <span
          v-if="isCorrect !== null"
          class="validation-badge"
          :class="{ success: isCorrect, error: !isCorrect }"
          role="status"
          aria-live="assertive"
        >
          {{ isCorrect ? '✓ Correto!' : '✗ Tente novamente' }}
        </span>
      </div>
      <pre class="output-body">{{ output || 'Clique em "Executar" para ver a saída...' }}</pre>
    </div>
  </div>
</template><style scoped>
.code-editor {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.editor-container {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-bg-tertiary);
  overflow: hidden;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-bg-tertiary);
  border-bottom: 1px solid var(--color-bg-secondary);
}

.editor-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.editor-actions {
  display: flex;
  gap: var(--spacing-xs);
}

.action-btn {
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  padding: var(--spacing-xs);
  border-radius: var(--radius-sm);
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}

.action-btn:hover {
  opacity: 1;
  background-color: var(--color-bg-secondary);
}

.editor-body {
  display: flex;
  flex-direction: column;
}

.code-area {
  display: flex;
  min-height: 200px;
  max-height: 400px;
}

.line-numbers {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-md) var(--spacing-sm);
  background-color: var(--color-bg-secondary);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  text-align: right;
  user-select: none;
  min-width: 40px;
}

.code-input {
  flex: 1;
  padding: var(--spacing-md);
  background-color: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  border: none;
  resize: none;
  outline: none;
  white-space: pre;
  overflow: auto;
}

.hints-panel {
  padding: var(--spacing-md);
  background-color: rgba(245, 158, 11, 0.1);
  border-top: 1px solid var(--color-warning);
}

.hint-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--color-warning);
}

.hint-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.editor-footer {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-bg-tertiary);
}

.output-container {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-bg-tertiary);
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-bg-tertiary);
  border-bottom: 1px solid var(--color-bg-secondary);
}

.output-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.validation-badge {
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.validation-badge.success {
  background-color: rgba(16, 185, 129, 0.2);
  color: var(--color-success);
}

.validation-badge.error {
  background-color: rgba(239, 68, 68, 0.2);
  color: var(--color-error);
}

.output-body {
  padding: var(--spacing-md);
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  min-height: 100px;
  max-height: 200px;
  overflow: auto;
  color: var(--color-text-secondary);
  background: transparent;
}
</style>
