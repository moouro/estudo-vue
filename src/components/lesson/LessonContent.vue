<script setup lang="ts">
import type { LessonContent as LessonContentType } from '../../types'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'

defineProps<{
  content: LessonContentType[]
}>()

hljs.registerLanguage('javascript', javascript)

const highlightCode = (code: string, language = 'javascript') => {
  try {
    return hljs.highlight(code, { language }).value
  } catch {
    return code
  }
}
</script>

<template>
  <div class="lesson-content">
    <div 
      v-for="item in content" 
      :key="item.id" 
      class="content-block"
      :class="`content-${item.type}`"
    >
      <!-- Texto normal -->
      <div v-if="item.type === 'text'" class="text-block" v-html="item.content" />
      
      <!-- Bloco de código -->
      <div v-else-if="item.type === 'code'" class="code-block">
        <div class="code-header">
          <span class="code-language">{{ item.language || 'javascript' }}</span>
        </div>
        <pre><code v-html="highlightCode(item.content, item.language)" /></pre>
      </div>
      
      <!-- Exemplo interativo -->
      <div v-else-if="item.type === 'example'" class="example-block">
        <div class="example-header">
          <span class="example-icon">📌</span>
          <span>Exemplo</span>
        </div>
        <pre><code v-html="highlightCode(item.content)" /></pre>
      </div>
      
      <!-- Dica -->
      <div v-else-if="item.type === 'tip'" class="tip-block">
        <span class="tip-icon">💡</span>
        <div class="tip-content" v-html="item.content" />
      </div>
      
      <!-- Aviso -->
      <div v-else-if="item.type === 'warning'" class="warning-block">
        <span class="warning-icon">⚠️</span>
        <div class="warning-content" v-html="item.content" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.lesson-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.content-block {
  line-height: 1.8;
}

.text-block {
  color: var(--color-text-secondary);
}

.text-block :deep(h2) {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-top: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

.text-block :deep(h3) {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
  margin-top: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}

.text-block :deep(strong) {
  color: var(--color-text-primary);
  font-weight: 600;
}

.text-block :deep(code) {
  background-color: var(--color-bg-tertiary);
  padding: 0.125rem 0.375rem;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 0.9em;
  color: var(--color-primary-light);
}

.text-block :deep(ul),
.text-block :deep(ol) {
  margin: var(--spacing-md) 0;
  padding-left: var(--spacing-xl);
}

.text-block :deep(li) {
  margin-bottom: var(--spacing-sm);
}

.code-block {
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-bg-tertiary);
}

.code-header {
  padding: var(--spacing-xs) var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-bg-primary);
}

.code-language {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.code-block pre {
  margin: 0;
  padding: var(--spacing-md);
  overflow-x: auto;
  background: transparent;
}

.code-block code {
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  background: transparent;
  padding: 0;
}

/* Highlight.js colors */
.code-block :deep(.hljs-keyword) { color: #c792ea; }
.code-block :deep(.hljs-string) { color: #c3e88d; }
.code-block :deep(.hljs-number) { color: #f78c6c; }
.code-block :deep(.hljs-function) { color: #82aaff; }
.code-block :deep(.hljs-title) { color: #82aaff; }
.code-block :deep(.hljs-params) { color: #f8fafc; }
.code-block :deep(.hljs-comment) { color: #676e95; font-style: italic; }
.code-block :deep(.hljs-built_in) { color: #ffcb6b; }
.code-block :deep(.hljs-literal) { color: #ff5370; }

.example-block {
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: rgba(99, 102, 241, 0.1);
  border: 1px solid var(--color-primary);
}

.example-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: rgba(99, 102, 241, 0.2);
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-primary-light);
}

.example-icon {
  font-size: 1rem;
}

.example-block pre {
  margin: 0;
  padding: var(--spacing-md);
  background: transparent;
}

.example-block code {
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  background: transparent;
  padding: 0;
}

.tip-block {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  background-color: rgba(16, 185, 129, 0.1);
  border: 1px solid var(--color-success);
}

.tip-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.tip-content {
  color: var(--color-text-secondary);
}

.tip-content :deep(strong) {
  color: var(--color-success);
}

.warning-block {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  background-color: rgba(245, 158, 11, 0.1);
  border: 1px solid var(--color-warning);
}

.warning-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.warning-content {
  color: var(--color-text-secondary);
}

.warning-content :deep(strong) {
  color: var(--color-warning);
}
</style>
