<script setup lang="ts">
import { computed } from 'vue'
import { modulesData } from '@/content'

const vueBasicsId = computed(() =>
  Object.prototype.hasOwnProperty.call(modulesData, 'vue-basics')
    ? 'vue-basics'
    : Object.keys(modulesData)[0]
)
</script>

<template>
  <article class="prerequisites-view">
    <h1 class="prerequisites-title">Pré-requisitos</h1>

    <p class="prerequisites-copy">
      Este projeto é só Vue. Ele parte do princípio de que você já tem base sólida em HTML, CSS, JavaScript e TypeScript. Aqui ninguém volta para explicar variável, função, método de array ou interface; o tempo vai para reatividade, componentes, Router, Pinia e testes. Se a base ainda está frágil, comece por
      <a
        href="https://html.mouro.dev"
        target="_blank"
        rel="noopener noreferrer"
        class="external-link"
      >html.mouro.dev</a>,
      <a
        href="https://css.mouro.dev"
        target="_blank"
        rel="noopener noreferrer"
        class="external-link"
      >css.mouro.dev</a>
      e
      <a
        href="https://js.mouro.dev"
        target="_blank"
        rel="noopener noreferrer"
        class="external-link"
      >js.mouro.dev</a>.
      A grade de TypeScript está a caminho. Depois volte.
    </p>

    <div class="prerequisites-actions">
      <router-link to="/" class="btn btn-secondary">
        Voltar ao início
      </router-link>
      <router-link
        v-if="vueBasicsId"
        :to="`/modulo/${vueBasicsId}`"
        class="btn btn-primary"
      >
        Ir para Vue 3 Fundamentos
      </router-link>
    </div>
  </article>
</template>

<style scoped>
.prerequisites-view {
  max-width: 680px;
  margin: 0 auto;
  padding: var(--spacing-xl) 0;
}

.prerequisites-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
}

.prerequisites-copy {
  font-size: var(--font-size-lg);
  line-height: 1.75;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-xl);
}

.external-link {
  color: var(--color-vue-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.external-link:hover {
  opacity: 0.85;
}

.external-link:focus-visible {
  outline: 2px solid var(--color-vue);
  outline-offset: 2px;
  border-radius: 2px;
}

.prerequisites-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}
</style>
