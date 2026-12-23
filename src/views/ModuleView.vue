<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import { useProgressStore } from '@/stores/progressStore'
import { modulesData } from '@/content'
import AppIcon from '@/components/common/AppIcon.vue'

const route = useRoute()
const progressStore = useProgressStore()

const moduleId = computed(() => route.params.moduleId as string)
const currentModule = computed(() => modulesData[moduleId.value])

watch(
  moduleId,
  (newId) => {
    if (newId && modulesData[newId] && !route.params.sectionId) {
      progressStore.initializeModule(newId)
      if (progressStore.currentModule !== newId) {
        progressStore.setCurrentPosition(newId)
      }
    }
  },
  { immediate: true }
)

const isChildRoute = computed(() =>
  Boolean(route.params.sectionId || route.name === 'Quiz' || route.params.projectId)
)

const moduleProgress = computed(() => progressStore.getModuleProgress(moduleId.value))

const completedSectionsCount = computed(() => {
  if (!currentModule.value) return 0
  return currentModule.value.sections.filter((section) =>
    Boolean(progressStore.getSectionProgress(moduleId.value, section.id)?.completed)
  ).length
})

const progressPercent = computed(() => moduleProgress.value?.progress || 0)

/**
 * Índice da seção considerada "Atual" (primeira não concluída, ou
 * a seção salva em currentSection caso ela pertença a este módulo e não esteja concluída).
 */
const currentSectionIndex = computed(() => {
  if (!currentModule.value) return -1
  const savedSectionId =
    progressStore.currentModule === moduleId.value ? progressStore.currentSection : undefined

  if (savedSectionId) {
    const idx = currentModule.value.sections.findIndex((s) => s.id === savedSectionId)
    if (idx !== -1 && !progressStore.getSectionProgress(moduleId.value, savedSectionId)?.completed) {
      return idx
    }
  }

  return currentModule.value.sections.findIndex(
    (s) => !progressStore.getSectionProgress(moduleId.value, s.id)?.completed
  )
})

const getSectionState = (
  sectionId: string,
  index: number
): 'completed' | 'current' | 'next' | 'upcoming' => {
  if (progressStore.getSectionProgress(moduleId.value, sectionId)?.completed) {
    return 'completed'
  }
  if (index === currentSectionIndex.value) {
    return 'current'
  }
  if (currentSectionIndex.value !== -1 && index === currentSectionIndex.value + 1) {
    return 'next'
  }
  return 'upcoming'
}

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')
</script>

<template>
  <div v-if="currentModule" class="module-view">
    <RouterView v-if="isChildRoute" />

    <div v-else class="module-overview">
      <router-link to="/" class="back-link">
        <AppIcon name="arrow-left" :size="15" />
        <span>Início</span>
      </router-link>

      <header class="module-header">
        <div class="module-info">
          <h1>{{ currentModule.title }}</h1>
          <p>{{ currentModule.description }}</p>
        </div>

        <div class="module-progress-block">
          <div class="progress-summary tabular-nums">
            <span>{{ completedSectionsCount }} de {{ currentModule.sections.length }} seções</span>
            <span class="progress-pct">{{ progressPercent }}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar-fill" :style="{ width: `${progressPercent}%` }" />
          </div>
        </div>
      </header>

      <section class="sections-block" aria-labelledby="sections-heading">
        <h2 id="sections-heading">Seções</h2>

        <ol class="sections-list">
          <li
            v-for="(section, index) in currentModule.sections"
            :key="section.id"
            class="section-row"
            :class="`state-${getSectionState(section.id, index)}`"
          >
            <router-link
              :to="`/modulo/${moduleId}/secao/${section.id}`"
              class="section-link"
            >
              <div class="section-marker" aria-hidden="true">
                <AppIcon
                  v-if="getSectionState(section.id, index) === 'completed'"
                  name="check"
                  :size="16"
                />
                <span v-else class="marker-num">{{ formatIndex(index) }}</span>
              </div>

              <div class="section-main">
                <div class="section-top">
                  <h3>{{ section.title }}</h3>
                  <span
                    v-if="getSectionState(section.id, index) === 'completed'"
                    class="state-label is-completed"
                  >
                    Concluída
                  </span>
                  <span
                    v-else-if="getSectionState(section.id, index) === 'current'"
                    class="state-label is-current"
                  >
                    Atual
                  </span>
                  <span
                    v-else-if="getSectionState(section.id, index) === 'next'"
                    class="state-label is-next"
                  >
                    Próxima
                  </span>
                </div>
                <p class="section-desc">{{ section.description }}</p>
                <span class="section-meta tabular-nums">
                  {{ section.exercises.length }} exercícios · 1 projeto
                </span>
              </div>

              <AppIcon name="arrow-right" :size="16" class="section-arrow" />
            </router-link>
          </li>
        </ol>
      </section>

      <section class="module-extras" aria-labelledby="extras-heading">
        <h2 id="extras-heading">Quiz e projetos</h2>

        <div class="extras-list">
          <router-link :to="`/modulo/${moduleId}/quiz`" class="extra-row is-quiz">
            <AppIcon name="check" :size="16" class="extra-icon" />
            <div class="extra-main">
              <h3>{{ currentModule.quiz.title }}</h3>
              <p class="tabular-nums">
                <template v-if="moduleProgress?.quizCompleted">
                  Nota: {{ moduleProgress.quizScore }}% (mínimo {{ currentModule.quiz.passingScore }}%)
                </template>
                <template v-else>
                  {{ currentModule.quiz.questions.length }} questões · mínimo {{ currentModule.quiz.passingScore }}%
                </template>
              </p>
            </div>
            <AppIcon name="arrow-right" :size="15" class="extra-arrow" />
          </router-link>

          <router-link
            v-for="section in currentModule.sections"
            :key="`project-${section.id}`"
            :to="`/modulo/${moduleId}/projeto/${section.project.id}`"
            class="extra-row"
          >
            <AppIcon name="folder" :size="16" class="extra-icon" />
            <div class="extra-main">
              <h3>{{ section.project.title }}</h3>
              <p>Projeto · {{ section.title }}</p>
            </div>
            <AppIcon name="arrow-right" :size="15" class="extra-arrow" />
          </router-link>
        </div>
      </section>
    </div>
  </div>

  <div v-else class="module-not-found">
    <h1>Módulo não encontrado</h1>
    <p>O módulo "{{ moduleId }}" não existe nesta grade.</p>
    <router-link to="/" class="btn btn-primary">
      Voltar ao início
    </router-link>
  </div>
</template>

<style scoped>
.module-view {
  max-width: 820px;
  margin: 0 auto;
  padding-bottom: var(--spacing-2xl);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.back-link:hover {
  color: var(--color-accent);
}

.module-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--spacing-xl);
}

.module-info h1 {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: var(--spacing-xs);
}

.module-info p {
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  max-width: 62ch;
  margin: 0;
}

.module-progress-block {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-width: 360px;
}

.progress-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.progress-pct {
  font-weight: 600;
  color: var(--color-accent);
}

.module-progress-block .progress-bar {
  height: 4px;
}

/* Seções */
.sections-block {
  margin-bottom: var(--spacing-2xl);
}

.sections-block h2,
.module-extras h2 {
  font-size: var(--font-size-lg);
  font-weight: 600;
  margin-bottom: var(--spacing-md);
}

.sections-list {
  list-style: none;
  border-top: 1px solid var(--color-border);
}

.section-row {
  border-bottom: 1px solid var(--color-border);
  position: relative;
}

.section-row.state-current::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: var(--color-accent);
}

.section-row.state-current .section-link {
  background-color: var(--color-bg-card);
}

.section-link {
  display: grid;
  grid-template-columns: 36px 1fr 18px;
  align-items: start;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-md);
  color: inherit;
  text-decoration: none;
  transition: background-color var(--transition-fast);
}

.section-link:hover {
  background-color: var(--color-bg-secondary);
}

.section-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.section-marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  margin-top: 0.1rem;
}

.state-completed .section-marker {
  border-color: var(--color-accent);
  background-color: var(--color-accent-subtle);
  color: var(--color-accent);
}

.state-current .section-marker {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.marker-num {
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.section-main {
  min-width: 0;
}

.section-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs) var(--spacing-md);
  margin-bottom: 0.25rem;
}

.section-top h3 {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--color-text-primary);
}

.state-completed .section-top h3 {
  color: var(--color-text-secondary);
}

.state-label {
  font-size: var(--font-size-xs);
  font-weight: 600;
}

.state-label.is-completed,
.state-label.is-current {
  color: var(--color-accent);
}

.state-label.is-next {
  color: var(--color-text-muted);
}

.section-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 0.35rem;
}

.section-meta {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.section-arrow {
  margin-top: 0.35rem;
  color: var(--color-text-muted);
}

.section-link:hover .section-arrow,
.state-current .section-arrow {
  color: var(--color-accent);
}

/* Quiz e Projetos */
.extras-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border);
}

.extra-row {
  display: grid;
  grid-template-columns: 20px 1fr 16px;
  align-items: center;
  gap: var(--spacing-md);
  padding: 0.75rem var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
  color: inherit;
  text-decoration: none;
  transition: background-color var(--transition-fast);
}

.extra-row:hover {
  background-color: var(--color-bg-secondary);
}

.extra-row.is-quiz .extra-icon {
  color: var(--color-accent);
}

.extra-icon {
  color: var(--color-text-muted);
}

.extra-main {
  min-width: 0;
}

.extra-main h3 {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.1rem;
}

.extra-main p {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin: 0;
}

.extra-arrow {
  color: var(--color-text-muted);
}

.extra-row:hover .extra-arrow {
  color: var(--color-accent);
}

.module-not-found {
  max-width: 560px;
  margin: 0 auto;
  padding: var(--spacing-2xl) 0;
}

.module-not-found h1 {
  margin-bottom: var(--spacing-sm);
}

@media (max-width: 768px) {
  .module-info h1 {
    font-size: var(--font-size-2xl);
  }

  .module-progress-block {
    max-width: none;
  }

  .section-link {
    grid-template-columns: 30px 1fr;
    padding: var(--spacing-md) var(--spacing-sm);
    gap: var(--spacing-sm);
  }

  .section-arrow {
    display: none;
  }
}
</style>
