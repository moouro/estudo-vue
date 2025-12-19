<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter, RouterView } from 'vue-router'
import { useProgressStore } from '../stores/progressStore'
import { modulesData } from '../content'

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const moduleId = computed(() => route.params.moduleId as string)
const currentModule = computed(() => modulesData[moduleId.value])

watch(moduleId, (newId) => {
  if (newId) {
    progressStore.initializeModule(newId)
    progressStore.setCurrentPosition(newId)
  }
}, { immediate: true })

const navigateToSection = (sectionId: string) => {
  router.push(`/modulo/${moduleId.value}/secao/${sectionId}`)
}

const navigateToQuiz = () => {
  router.push(`/modulo/${moduleId.value}/quiz`)
}

const navigateToProject = (projectId: string) => {
  router.push(`/modulo/${moduleId.value}/projeto/${projectId}`)
}

const getSectionProgress = (sectionId: string) => {
  return progressStore.getSectionProgress(moduleId.value, sectionId)
}

const moduleProgress = computed(() => {
  return progressStore.getModuleProgress(moduleId.value)
})
</script>

<template>
  <div v-if="currentModule" class="module-view animate-fade-in">
    <!-- Se tem uma rota filha (seção, quiz, projeto), mostra ela -->
    <RouterView v-if="route.params.sectionId || route.name === 'Quiz' || route.params.projectId" />
    
    <!-- Senão, mostra a visão geral do módulo -->
    <div v-else class="module-overview">
      <header class="module-header">
        <div class="module-info">
          <span class="module-icon">{{ currentModule.icon }}</span>
          <div>
            <h1>{{ currentModule.title }}</h1>
            <p>{{ currentModule.description }}</p>
          </div>
        </div>
        <div class="module-progress-card">
          <span class="progress-label">Seu Progresso</span>
          <div class="progress-bar">
            <div
              class="progress-bar-fill"
              :style="{ width: `${moduleProgress?.progress || 0}%` }"
            />
          </div>
          <span class="progress-value">{{ moduleProgress?.progress || 0 }}%</span>
        </div>
      </header>

      <section class="sections-grid">
        <h2>Seções do Módulo</h2>
        
        <div class="sections-list">
          <div
            v-for="(section, index) in currentModule.sections"
            :key="section.id"
            class="section-card card"
            @click="navigateToSection(section.id)"
          >
            <div class="section-number">
              {{ index + 1 }}
            </div>
            <div class="section-content">
              <h3>{{ section.title }}</h3>
              <p>{{ section.description }}</p>
              <div class="section-meta">
                <span v-if="getSectionProgress(section.id)?.completed" class="badge badge-vue">
                  ✓ Completo
                </span>
                <span v-else>
                  📝 {{ section.exercises.length }} exercícios
                </span>
              </div>
            </div>
            <div class="section-arrow">
              →
            </div>
          </div>
        </div>
      </section>

      <section class="module-actions">
        <div class="action-card card" @click="navigateToQuiz">
          <span class="action-icon">📋</span>
          <div>
            <h3>Quiz Final</h3>
            <p v-if="moduleProgress?.quizCompleted">
              Pontuação: {{ moduleProgress.quizScore }}%
            </p>
            <p v-else>
              Teste seus conhecimentos
            </p>
          </div>
        </div>
        
        <div
          v-for="section in currentModule.sections"
          :key="`project-${section.id}`"
          class="action-card card"
          @click="navigateToProject(section.project.id)"
        >
          <span class="action-icon">🚀</span>
          <div>
            <h3>{{ section.project.title }}</h3>
            <p>Projeto prático</p>
          </div>
        </div>
      </section>
    </div>
  </div>
  
  <div v-else class="module-not-found">
    <h2>Módulo não encontrado</h2>
    <p>O módulo "{{ moduleId }}" não existe.</p>
    <router-link to="/" class="btn btn-primary">
      Voltar ao Início
    </router-link>
  </div>
</template>

<style scoped>
.module-view {
  max-width: 900px;
  margin: 0 auto;
}

.module-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-2xl);
  padding: var(--spacing-xl);
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-bg-tertiary);
}

.module-info {
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
}

.module-icon {
  font-size: 3rem;
}

.module-info h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-xs);
}

.module-info p {
  color: var(--color-text-secondary);
  margin: 0;
}

.module-progress-card {
  min-width: 200px;
  padding: var(--spacing-md);
  background-color: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
}

.progress-label {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xs);
}

.progress-value {
  display: block;
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-primary-light);
  text-align: right;
  margin-top: var(--spacing-xs);
}

.sections-grid {
  margin-bottom: var(--spacing-2xl);
}

.sections-grid h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-lg);
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.section-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  cursor: pointer;
}

.section-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}

.section-content {
  flex: 1;
}

.section-content h3 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-xs);
}

.section-content p {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}

.section-meta {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.section-arrow {
  font-size: var(--font-size-xl);
  color: var(--color-text-muted);
  transition: transform var(--transition-fast);
}

.section-card:hover .section-arrow {
  transform: translateX(5px);
  color: var(--color-primary-light);
}

.module-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-md);
}

.action-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  cursor: pointer;
}

.action-icon {
  font-size: 2rem;
}

.action-card h3 {
  font-size: var(--font-size-md);
  margin-bottom: var(--spacing-xs);
}

.action-card p {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin: 0;
}

.module-not-found {
  text-align: center;
  padding: var(--spacing-2xl);
}
</style>
