<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ExerciseValidation } from '../../types'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import { useCodeEditorShortcuts } from '../../composables/useKeyboardShortcuts'
import AppIcon from '@/components/common/AppIcon.vue'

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
    const logs: string[] = []
    const sandbox = {
      console: {
        log: (...args: unknown[]) => {
          logs.push(
            args
              .map((a) => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)))
              .join(' ')
          )
        },
        error: (...args: unknown[]) => {
          logs.push('[erro] ' + args.map((a) => String(a)).join(' '))
        },
        warn: (...args: unknown[]) => {
          logs.push('[aviso] ' + args.map((a) => String(a)).join(' '))
        },
      },
      alert: (msg: string) => logs.push('[alert] ' + msg),
      prompt: () => 'input simulado',
      confirm: () => true,
    }

    const wrappedCode = `
      (function(console, alert, prompt, confirm) {
        ${code.value}
      })
    `

    const fn = eval(wrappedCode)
    const result = fn(sandbox.console, sandbox.alert, sandbox.prompt, sandbox.confirm)

    if (result !== undefined) {
      logs.push(
        '→ ' + (typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result))
      )
    }

    output.value = logs.join('\n') || '(sem saída)'
    validateResult(logs)
  } catch (error) {
    output.value = `[erro] ${(error as Error).message}`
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
    try {
      let allPassed = true
      for (const testCase of validation.testCases) {
        const fnMatch = code.value.match(/function\s+(\w+)/)
        if (fnMatch) {
          const fnCode = `${code.value}; ${fnMatch[1]}(${testCase.input.map((i) => JSON.stringify(i)).join(', ')})`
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

useCodeEditorShortcuts(runCode)

watch(
  () => props.initialCode,
  (newCode) => {
    code.value = newCode
    output.value = ''
    isCorrect.value = null
    currentHintIndex.value = 0
  }
)

const handleTab = (e: KeyboardEvent) => {
  if (e.key === 'Tab') {
    e.preventDefault()
    const target = e.target as HTMLTextAreaElement
    const start = target.selectionStart
    const end = target.selectionEnd
    code.value = code.value.substring(0, start) + '  ' + code.value.substring(end)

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
        <span class="editor-title">
          <AppIcon name="code" :size="15" />
          <span>Editor</span>
        </span>
        <div class="editor-actions">
          <button
            type="button"
            class="action-btn"
            title="Resetar código"
            aria-label="Resetar código"
            @click="resetCode"
          >
            <AppIcon name="rotate-ccw" :size="15" />
          </button>
          <button
            v-if="hints && hints.length"
            type="button"
            class="action-btn"
            :class="{ active: showHints }"
            title="Mostrar dicas"
            aria-label="Mostrar dicas"
            :aria-expanded="showHints"
            @click="showHints = !showHints"
          >
            <AppIcon name="info" :size="15" />
          </button>
        </div>
      </div>

      <div class="code-area">
        <div class="line-numbers tabular-nums" aria-hidden="true">
          <span v-for="n in code.split('\n').length" :key="n">{{ n }}</span>
        </div>
        <textarea
          v-model="code"
          class="code-input"
          spellcheck="false"
          aria-label="Editor de código"
          placeholder="Escreva seu código aqui..."
          @keydown="handleTab"
        />
      </div>

      <div
        v-if="showHints && hints"
        class="hints-panel"
        role="complementary"
        aria-label="Dicas do exercício"
      >
        <div class="hint-header">
          <span class="tabular-nums">Dica {{ currentHintIndex + 1 }} de {{ hints.length }}</span>
          <button
            v-if="currentHintIndex < hints.length - 1"
            type="button"
            class="btn btn-sm btn-secondary"
            @click="nextHint"
          >
            Próxima dica
          </button>
        </div>
        <p class="hint-text">{{ hints[currentHintIndex] }}</p>
      </div>

      <div class="editor-footer">
        <button
          type="button"
          class="btn btn-primary"
          :disabled="isRunning"
          aria-label="Executar código (Ctrl+Enter)"
          @click="runCode"
        >
          <AppIcon name="play" :size="14" />
          <span>{{ isRunning ? 'Executando...' : 'Executar' }}</span>
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          @click="showSolution"
        >
          <AppIcon name="eye" :size="15" />
          <span>Ver solução</span>
        </button>
        <span class="shortcut-hint">Ctrl+Enter</span>
      </div>
    </div>

    <div class="output-container" role="log" aria-live="polite" aria-label="Saída da execução">
      <div class="output-header">
        <span class="output-title">Saída</span>
        <span
          v-if="isCorrect !== null"
          class="validation-status"
          :class="{ success: isCorrect, error: !isCorrect }"
          role="status"
          aria-live="assertive"
        >
          <AppIcon :name="isCorrect ? 'check' : 'x'" :size="14" />
          <span>{{ isCorrect ? 'Correto' : 'Tente novamente' }}</span>
        </span>
      </div>
      <pre class="output-body">{{ output || 'Execute o código para ver a saída.' }}</pre>
    </div>
  </div>
</template>

<style scoped>
.code-editor {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.editor-container {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-strong);
  overflow: hidden;
  transition: border-color var(--transition-fast);
}

.editor-container:focus-within {
  border-color: var(--color-accent);
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
}

.editor-title {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
}

.editor-actions {
  display: flex;
  gap: 0.25rem;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background: none;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.action-btn:hover,
.action-btn.active {
  color: var(--color-text-primary);
  background-color: var(--color-bg-tertiary);
}

.code-area {
  display: flex;
  min-height: 260px;
  max-height: 460px;
}

.line-numbers {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-md) 0.6rem;
  background-color: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  text-align: right;
  user-select: none;
  min-width: 42px;
}

.code-input {
  flex: 1;
  min-width: 0;
  padding: var(--spacing-md);
  background-color: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  border: none;
  resize: vertical;
  outline: none;
  white-space: pre;
  overflow: auto;
}

.hints-panel {
  padding: var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  border-left: 2px solid var(--color-warning);
}

.hint-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 0.35rem;
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--color-warning);
}

.hint-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.editor-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 0.65rem var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
}

.shortcut-hint {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.output-container {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.45rem var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
}

.output-title {
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
}

.validation-status {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.validation-status.success {
  color: var(--color-accent);
}

.validation-status.error {
  color: var(--color-error);
}

.output-body {
  padding: var(--spacing-md);
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  min-height: 92px;
  max-height: 220px;
  overflow: auto;
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: 0;
}

@media (max-width: 768px) {
  .shortcut-hint {
    display: none;
  }
}
</style>
