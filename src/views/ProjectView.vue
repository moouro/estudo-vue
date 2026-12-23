<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { modulesData } from '../content'
import CodeEditor from '../components/editor/CodeEditor.vue'
import AppIcon from '@/components/common/AppIcon.vue'

const route = useRoute()
const router = useRouter()

const moduleId = computed(() => route.params.moduleId as string)
const projectId = computed(() => route.params.projectId as string)

const currentModule = computed(() => modulesData[moduleId.value])

const currentProject = computed(() => {
  for (const section of currentModule.value?.sections || []) {
    if (section.project.id === projectId.value) {
      return section.project
    }
  }
  return null
})

const validation = computed(() => ({
  type: 'output' as const,
  expected: 'Projeto completo'
}))

const goBackToModule = () => {
  router.push(`/modulo/${moduleId.value}`)
}
</script>

<template>
  <div v-if="currentProject" class="project-view animate-fade-in">
    <header class="project-header">
      <button class="back-btn" @click="goBackToModule">
        ← Voltar ao Módulo
      </button>
      <div class="project-title-area">
        <span class="project-icon"><AppIcon name="folder" :size="28" /></span>
        <div>
          <h1>{{ currentProject.title }}</h1>
          <p>{{ currentProject.description }}</p>
        </div>
      </div>
    </header>

    <div class="project-content">
      <aside class="project-sidebar">
        <div class="sidebar-section">
          <h3>Objetivos</h3>
          <ul class="objectives-list">
            <li v-for="objective in currentProject.objectives" :key="objective">
              <span class="check-icon"><AppIcon name="circle" :size="14" /></span>
              {{ objective }}
            </li>
          </ul>
        </div>

        <div class="sidebar-section">
          <h3>Dicas</h3>
          <div class="hints-list">
            <details v-for="(hint, index) in currentProject.hints" :key="index" class="hint-item">
              <summary>Dica {{ index + 1 }}</summary>
              <p>{{ hint }}</p>
            </details>
          </div>
        </div>

        <div class="sidebar-section">
          <h3>Precisa de Ajuda?</h3>
          <details class="solution-reveal">
            <summary class="btn btn-secondary btn-sm">
              Ver Solução
            </summary>
            <pre class="solution-code"><code>{{ currentProject.solution }}</code></pre>
          </details>
        </div>
      </aside>

      <main class="project-editor">
        <CodeEditor
          :initial-code="currentProject.starterCode"
          :solution="currentProject.solution"
          :validation="validation"
          :hints="currentProject.hints"
          :is-project="true"
        />
      </main>
    </div>
  </div>

  <div v-else class="project-not-found">
    <h1>Projeto não encontrado</h1>
    <router-link :to="`/modulo/${moduleId}`" class="btn btn-primary">
      Voltar ao Módulo
    </router-link>
  </div>
</template>

<style scoped>
.project-view {
  max-width: 1200px;
  margin: 0 auto;
}

.project-header {
  margin-bottom: var(--spacing-xl);
}

.back-btn {
  background: none;
  border: none;
  color: var(--color-primary-light);
  cursor: pointer;
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-md);
  padding: 0;
}

.back-btn:hover {
  color: var(--color-primary);
}

.project-title-area {
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
}

.project-icon {
  font-size: 3rem;
}

.project-title-area h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-xs);
}

.project-title-area p {
  color: var(--color-text-secondary);
  margin: 0;
}

.project-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: var(--spacing-xl);
}

.project-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.sidebar-section {
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  border: 1px solid var(--color-bg-tertiary);
}

.sidebar-section h3 {
  font-size: var(--font-size-md);
  margin-bottom: var(--spacing-md);
  color: var(--color-text-primary);
}

.objectives-list {
  list-style: none;
}

.objectives-list li {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.check-icon {
  color: var(--color-text-muted);
}

.hints-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.hint-item {
  background-color: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
}

.hint-item summary {
  cursor: pointer;
  font-size: var(--font-size-sm);
  color: var(--color-primary-light);
}

.hint-item p {
  margin-top: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.solution-reveal {
  margin-top: var(--spacing-sm);
}

.solution-reveal summary {
  list-style: none;
}

.solution-code {
  margin-top: var(--spacing-md);
  font-size: var(--font-size-sm);
  max-height: 300px;
  overflow: auto;
}

.project-editor {
  min-height: 500px;
}

.project-not-found {
  text-align: center;
  padding: var(--spacing-2xl);
}

@media (max-width: 900px) {
  .project-content {
    grid-template-columns: 1fr;
  }
}
</style>
