<script setup lang="ts">
import type { LessonContent as LessonContentType } from '../../types'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import AppIcon from '@/components/common/AppIcon.vue'

defineProps<{
  content: LessonContentType[]
}>()

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('xml', xml)

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const highlightCode = (code: string, language = 'javascript') => {
  const normalized = language.toLowerCase()
  const lang =
    normalized === 'html' || normalized === 'vue'
      ? 'xml'
      : normalized === 'ts'
        ? 'typescript'
        : normalized === 'js'
          ? 'javascript'
          : normalized

  try {
    if (hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value
    }
    return escapeHtml(code)
  } catch {
    return escapeHtml(code)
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
      <div v-if="item.type === 'text'" class="text-block" v-html="item.content" />

      <div v-else-if="item.type === 'code'" class="code-block">
        <div class="code-header">
          <span class="code-language">{{ item.language || 'javascript' }}</span>
        </div>
        <pre><code v-html="highlightCode(item.content, item.language)" /></pre>
      </div>

      <div v-else-if="item.type === 'example'" class="example-block">
        <div class="example-header">
          <AppIcon name="code" :size="14" />
          <span>Exemplo</span>
        </div>
        <pre><code v-html="highlightCode(item.content, item.language)" /></pre>
      </div>

      <div v-else-if="item.type === 'tip'" class="callout tip-block">
        <AppIcon name="info" :size="16" class="callout-icon tip-icon" />
        <div class="callout-body" v-html="item.content" />
      </div>

      <div v-else-if="item.type === 'warning'" class="callout warning-block">
        <AppIcon name="alert" :size="16" class="callout-icon warning-icon" />
        <div class="callout-body" v-html="item.content" />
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
  line-height: 1.75;
  min-width: 0;
}

.text-block {
  color: var(--color-text-secondary);
  font-size: var(--font-size-md);
}

.text-block :deep(h2) {
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
  margin-top: var(--spacing-lg);
  margin-bottom: var(--spacing-sm);
}

.text-block :deep(h3) {
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
  margin-top: var(--spacing-md);
  margin-bottom: var(--spacing-xs);
}

.text-block :deep(p:last-child) {
  margin-bottom: 0;
}

.text-block :deep(strong) {
  color: var(--color-text-primary);
  font-weight: 600;
}

.text-block :deep(code) {
  background-color: var(--color-bg-tertiary);
  padding: 0.1rem 0.35rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 0.875em;
  color: var(--color-text-primary);
}

.text-block :deep(ul),
.text-block :deep(ol) {
  margin: var(--spacing-sm) 0 var(--spacing-md);
  padding-left: var(--spacing-lg);
}

.text-block :deep(li) {
  margin-bottom: 0.35rem;
}

.code-block,
.example-block {
  border-radius: var(--radius-md);
  overflow: hidden;
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
}

.example-block {
  border-left: 2px solid var(--color-accent);
}

.code-header,
.example-header {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  font-size: var(--font-size-xs);
  font-weight: 500;
  color: var(--color-text-muted);
}

.code-language {
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.example-header {
  color: var(--color-accent);
}

.code-block pre,
.example-block pre {
  margin: 0;
  padding: var(--spacing-md);
  overflow-x: auto;
  background: transparent;
  border: none;
  border-radius: 0;
}

.code-block code,
.example-block code {
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  background: transparent;
  padding: 0;
  color: var(--color-text-primary);
}

/* Syntax highlight — tema escuro */
.code-block :deep(.hljs-keyword),
.example-block :deep(.hljs-keyword) {
  color: #56d39c;
}
.code-block :deep(.hljs-string),
.example-block :deep(.hljs-string) {
  color: #d4e8b4;
}
.code-block :deep(.hljs-number),
.example-block :deep(.hljs-number) {
  color: #f0b67f;
}
.code-block :deep(.hljs-function),
.code-block :deep(.hljs-title),
.example-block :deep(.hljs-function),
.example-block :deep(.hljs-title) {
  color: #9ec5ff;
}
.code-block :deep(.hljs-comment),
.example-block :deep(.hljs-comment) {
  color: #8f9aa5;
  font-style: italic;
}
.code-block :deep(.hljs-built_in),
.example-block :deep(.hljs-built_in) {
  color: #e6cf8b;
}
.code-block :deep(.hljs-literal),
.example-block :deep(.hljs-literal) {
  color: #f0a1a1;
}
.code-block :deep(.hljs-name),
.code-block :deep(.hljs-tag),
.example-block :deep(.hljs-name),
.example-block :deep(.hljs-tag) {
  color: #56d39c;
}
.code-block :deep(.hljs-attr),
.example-block :deep(.hljs-attr) {
  color: #9ec5ff;
}

/* Syntax highlight — tema claro (AA) */
:global(.theme-light) .code-block :deep(.hljs-keyword),
:global(.theme-light) .example-block :deep(.hljs-keyword) {
  color: #166534;
}
:global(.theme-light) .code-block :deep(.hljs-string),
:global(.theme-light) .example-block :deep(.hljs-string) {
  color: #3f6212;
}
:global(.theme-light) .code-block :deep(.hljs-number),
:global(.theme-light) .example-block :deep(.hljs-number) {
  color: #9a3412;
}
:global(.theme-light) .code-block :deep(.hljs-function),
:global(.theme-light) .code-block :deep(.hljs-title),
:global(.theme-light) .example-block :deep(.hljs-function),
:global(.theme-light) .example-block :deep(.hljs-title) {
  color: #1e40af;
}
:global(.theme-light) .code-block :deep(.hljs-comment),
:global(.theme-light) .example-block :deep(.hljs-comment) {
  color: #556068;
}
:global(.theme-light) .code-block :deep(.hljs-built_in),
:global(.theme-light) .example-block :deep(.hljs-built_in) {
  color: #854d0e;
}
:global(.theme-light) .code-block :deep(.hljs-literal),
:global(.theme-light) .example-block :deep(.hljs-literal) {
  color: #991b1b;
}
:global(.theme-light) .code-block :deep(.hljs-name),
:global(.theme-light) .code-block :deep(.hljs-tag),
:global(.theme-light) .example-block :deep(.hljs-name),
:global(.theme-light) .example-block :deep(.hljs-tag) {
  color: #166534;
}
:global(.theme-light) .code-block :deep(.hljs-attr),
:global(.theme-light) .example-block :deep(.hljs-attr) {
  color: #1e40af;
}

/* Callouts */
.callout {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-left-width: 2px;
}

.tip-block {
  border-left-color: var(--color-accent);
}

.tip-icon {
  color: var(--color-accent);
}

.warning-block {
  border-left-color: var(--color-warning);
}

.warning-icon {
  color: var(--color-warning);
}

.callout-icon {
  margin-top: 0.2rem;
}

.callout-body {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.callout-body :deep(strong) {
  color: var(--color-text-primary);
}
</style>
