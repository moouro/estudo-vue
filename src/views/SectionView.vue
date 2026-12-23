<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProgressStore } from '@/stores/progressStore'
import { modulesData } from '@/content'
import CodeEditor from '@/components/editor/CodeEditor.vue'
import LessonContent from '@/components/lesson/LessonContent.vue'
import AppIcon from '@/components/common/AppIcon.vue'

type TabId = 'content' | 'exercises' | 'project'

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const moduleId = computed(() => route.params.moduleId as string)
const sectionId = computed(() => route.params.sectionId as string)

const currentModule = computed(() => modulesData[moduleId.value])
const currentSection = computed(() =>
  currentModule.value?.sections.find((s) => s.id === sectionId.value)
)

const currentTab = ref<TabId>('content')
const currentExerciseIndex = ref(0)
const tabButtonRefs = ref<Record<TabId, HTMLButtonElement | null>>({
  content: null,
  exercises: null,
  project: null,
})

const tabs = computed(() => [
  { id: 'content' as const, label: 'Conteúdo' },
  {
    id: 'exercises' as const,
    label: `Exercícios (${currentSection.value?.exercises.length || 0})`,
  },
  { id: 'project' as const, label: 'Projeto' },
])

const currentExercise = computed(() =>
  currentSection.value?.exercises[currentExerciseIndex.value]
)

const sectionIndex = computed(() => {
  const idx = currentModule.value?.sections.findIndex((s) => s.id === sectionId.value)
  return idx !== undefined && idx >= 0 ? idx : 0
})

const prevSection = computed(() => {
  if (!currentModule.value || sectionIndex.value <= 0) return null
  return currentModule.value.sections[sectionIndex.value - 1] || null
})

const nextSection = computed(() => {
  if (!currentModule.value) return null
  if (sectionIndex.value >= currentModule.value.sections.length - 1) return null
  return currentModule.value.sections[sectionIndex.value + 1] || null
})

const isSectionCompleted = computed(() =>
  Boolean(progressStore.getSectionProgress(moduleId.value, sectionId.value)?.completed)
)

watch(
  [moduleId, sectionId],
  ([newModuleId, newSectionId]) => {
    if (newModuleId && newSectionId && modulesData[newModuleId]) {
      progressStore.initializeModule(newModuleId)
      progressStore.setCurrentPosition(newModuleId, newSectionId)
      currentTab.value = 'content'
      currentExerciseIndex.value = 0
    }
  },
  { immediate: true }
)

const setTabRef = (id: TabId, el: unknown) => {
  tabButtonRefs.value[id] = el instanceof HTMLButtonElement ? el : null
}

const selectTab = (tabId: TabId, focus = false) => {
  currentTab.value = tabId
  if (focus) {
    nextTick(() => {
      tabButtonRefs.value[tabId]?.focus()
    })
  }
}

const handleTabKeydown = (event: KeyboardEvent) => {
  const order: TabId[] = ['content', 'exercises', 'project']
  const currentIndex = order.indexOf(currentTab.value)
  let nextIndex: number | null = null

  if (event.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % order.length
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + order.length) % order.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = order.length - 1
  }

  if (nextIndex !== null) {
    event.preventDefault()
    event.stopPropagation()
    const targetTab = order[nextIndex]
    if (targetTab) {
      selectTab(targetTab, true)
    }
  }
}

const goToNextExercise = () => {
  if (
    currentSection.value &&
    currentExerciseIndex.value < currentSection.value.exercises.length - 1
  ) {
    currentExerciseIndex.value++
  }
}

const goToPrevExercise = () => {
  if (currentExerciseIndex.value > 0) {
    currentExerciseIndex.value--
  }
}

const onExerciseComplete = () => {
  if (currentSection.value && currentExercise.value) {
    progressStore.completeExercise(moduleId.value, sectionId.value, currentExercise.value.id)
  }
}

const completeCurrentSection = () => {
  if (!currentSection.value) return
  const totalExercises = currentSection.value.exercises.length
  const completedExercises =
    progressStore.getSectionProgress(moduleId.value, sectionId.value)?.exercisesCompleted ||
    totalExercises

  progressStore.completeSection(moduleId.value, sectionId.value, completedExercises, totalExercises)

  if (nextSection.value) {
    router.push(`/modulo/${moduleId.value}/secao/${nextSection.value.id}`)
  } else {
    router.push(`/modulo/${moduleId.value}`)
  }
}
</script>

<template>
  <article
    v-if="currentSection && currentModule"
    class="section-view"
    :class="{ 'is-wide': currentTab === 'exercises' }"
  >
    <header class="section-header">
      <div class="section-top-meta">
        <router-link :to="`/modulo/${moduleId}`" class="back-link">
          <AppIcon name="arrow-left" :size="15" />
          <span>{{ currentModule.title }}</span>
        </router-link>
        <span class="section-position tabular-nums">
          Seção {{ sectionIndex + 1 }} de {{ currentModule.sections.length }}
        </span>
      </div>

      <h1>{{ currentSection.title }}</h1>
      <p class="section-lead">{{ currentSection.description }}</p>
    </header>

    <!-- Abas acessíveis por teclado -->
    <div
      class="section-tabs"
      role="tablist"
      aria-label="Partes da lição"
      @keydown="handleTabKeydown"
    >
      <button
        v-for="tab in tabs"
        :id="`tab-${tab.id}`"
        :key="tab.id"
        :ref="(el) => setTabRef(tab.id, el)"
        type="button"
        role="tab"
        class="tab-btn"
        :class="{ active: currentTab === tab.id }"
        :aria-selected="currentTab === tab.id"
        :aria-controls="`panel-${tab.id}`"
        :tabindex="currentTab === tab.id ? 0 : -1"
        @click="selectTab(tab.id)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Painel: Conteúdo (coluna de leitura) -->
    <div
      v-show="currentTab === 'content'"
      id="panel-content"
      role="tabpanel"
      aria-labelledby="tab-content"
      tabindex="0"
      class="tab-panel reading-column"
    >
      <LessonContent :content="currentSection.content" />

      <div class="panel-cta">
        <button type="button" class="btn btn-primary" @click="selectTab('exercises', true)">
          <span>Ir para exercícios</span>
          <AppIcon name="arrow-right" :size="16" />
        </button>
      </div>
    </div>

    <!-- Painel: Exercícios (editor em destaque) -->
    <div
      v-show="currentTab === 'exercises'"
      id="panel-exercises"
      role="tabpanel"
      aria-labelledby="tab-exercises"
      tabindex="0"
      class="tab-panel exercises-panel"
    >
      <div class="exercise-toolbar">
        <span class="exercise-counter tabular-nums">
          Exercício {{ currentExerciseIndex + 1 }} de {{ currentSection.exercises.length }}
        </span>
        <div class="exercise-nav-btns">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            :disabled="currentExerciseIndex === 0"
            @click="goToPrevExercise"
          >
            <AppIcon name="arrow-left" :size="14" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            :disabled="currentExerciseIndex === currentSection.exercises.length - 1"
            @click="goToNextExercise"
          >
            <span>Próximo</span>
            <AppIcon name="arrow-right" :size="14" />
          </button>
        </div>
      </div>

      <div v-if="currentExercise" class="exercise-block">
        <div class="exercise-prompt">
          <h2>{{ currentExercise.title }}</h2>
          <p>{{ currentExercise.description }}</p>
        </div>

        <CodeEditor
          :initial-code="currentExercise.initialCode"
          :solution="currentExercise.solution"
          :validation="currentExercise.validation"
          :hints="currentExercise.hints"
          @complete="onExerciseComplete"
        />
      </div>
    </div>

    <!-- Painel: Projeto -->
    <div
      v-show="currentTab === 'project'"
      id="panel-project"
      role="tabpanel"
      aria-labelledby="tab-project"
      tabindex="0"
      class="tab-panel project-panel"
    >
      <div class="project-card">
        <span class="project-eyebrow">Projeto prático</span>
        <h2>{{ currentSection.project.title }}</h2>
        <p class="project-desc">{{ currentSection.project.description }}</p>

        <h3>Objetivos</h3>
        <ul class="objectives-list">
          <li v-for="objective in currentSection.project.objectives" :key="objective">
            <AppIcon name="check" :size="15" class="objective-icon" />
            <span>{{ objective }}</span>
          </li>
        </ul>

        <router-link
          :to="`/modulo/${moduleId}/projeto/${currentSection.project.id}`"
          class="btn btn-primary"
        >
          <span>Abrir projeto</span>
          <AppIcon name="arrow-right" :size="16" />
        </router-link>
      </div>
    </div>

    <!-- Rodapé de navegação -->
    <footer class="section-footer">
      <div class="footer-slot is-start">
        <router-link
          v-if="prevSection"
          :to="`/modulo/${moduleId}/secao/${prevSection.id}`"
          class="footer-nav-link"
        >
          <span class="footer-nav-label">
            <AppIcon name="arrow-left" :size="14" />
            Anterior
          </span>
          <span class="footer-nav-title">{{ prevSection.title }}</span>
        </router-link>
      </div>

      <div class="footer-slot is-center">
        <button
          v-if="!isSectionCompleted"
          type="button"
          class="btn btn-primary"
          @click="completeCurrentSection"
        >
          <AppIcon name="check" :size="16" />
          <span>Concluir seção</span>
        </button>
        <span v-else class="completed-state">
          <AppIcon name="check" :size="16" />
          <span>Seção concluída</span>
        </span>
      </div>

      <div class="footer-slot is-end">
        <router-link
          v-if="nextSection"
          :to="`/modulo/${moduleId}/secao/${nextSection.id}`"
          class="footer-nav-link is-right"
        >
          <span class="footer-nav-label">
            Próxima
            <AppIcon name="arrow-right" :size="14" />
          </span>
          <span class="footer-nav-title">{{ nextSection.title }}</span>
        </router-link>
        <router-link
          v-else
          :to="`/modulo/${moduleId}`"
          class="footer-nav-link is-right"
        >
          <span class="footer-nav-label">
            Módulo
            <AppIcon name="arrow-right" :size="14" />
          </span>
          <span class="footer-nav-title">Voltar ao módulo</span>
        </router-link>
      </div>
    </footer>
  </article>

  <div v-else class="section-not-found">
    <h1>Seção não encontrada</h1>
    <router-link :to="`/modulo/${moduleId}`" class="btn btn-primary">
      Voltar ao módulo
    </router-link>
  </div>
</template>

<style scoped>
.section-view {
  max-width: 72ch;
  margin: 0 auto;
  padding-bottom: var(--spacing-2xl);
  transition: max-width var(--transition-fast);
}

.section-view.is-wide {
  max-width: 960px;
}

.section-header {
  margin-bottom: var(--spacing-lg);
}

.section-top-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.back-link:hover {
  color: var(--color-accent);
}

.section-position {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.section-header h1 {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: var(--spacing-xs);
}

.section-lead {
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Abas WAI-ARIA */
.section-tabs {
  display: flex;
  gap: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--spacing-xl);
  overflow-x: auto;
  overflow-y: hidden;
}

.tab-btn {
  position: relative;
  padding: 0.7rem 0.25rem;
  background: none;
  border: none;
  font-family: inherit;
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--transition-fast);
}

.tab-btn:hover {
  color: var(--color-text-primary);
}

.tab-btn.active {
  color: var(--color-accent);
  font-weight: 600;
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background-color: var(--color-accent);
}

.tab-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
  border-radius: var(--radius-sm);
}

.tab-panel {
  min-height: 280px;
}

.tab-panel:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 6px;
  border-radius: var(--radius-sm);
}

.panel-cta {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border);
  display: flex;
  justify-content: flex-end;
}

/* Exercícios */
.exercise-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.exercise-counter {
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--color-text-muted);
}

.exercise-nav-btns {
  display: flex;
  gap: var(--spacing-xs);
}

.exercise-prompt {
  margin-bottom: var(--spacing-lg);
}

.exercise-prompt h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-xs);
}

.exercise-prompt p {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Projeto */
.project-card {
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.project-eyebrow {
  display: block;
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-accent);
  margin-bottom: var(--spacing-xs);
}

.project-card h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-xs);
}

.project-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.project-card h3 {
  font-size: var(--font-size-sm);
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.objectives-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xl);
}

.objectives-list li {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.objective-icon {
  color: var(--color-accent);
  margin-top: 0.25rem;
}

/* Rodapé */
.section-footer {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-2xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border);
}

.footer-slot.is-center {
  display: flex;
  justify-content: center;
}

.footer-slot.is-end {
  display: flex;
  justify-content: flex-end;
}

.footer-nav-link {
  display: inline-flex;
  flex-direction: column;
  gap: 0.15rem;
  color: var(--color-text-primary);
  text-decoration: none;
  max-width: 240px;
}

.footer-nav-link.is-right {
  align-items: flex-end;
  text-align: right;
}

.footer-nav-label {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.footer-nav-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.footer-nav-link:hover .footer-nav-title {
  color: var(--color-accent);
}

.completed-state {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-accent);
}

.section-not-found {
  max-width: 560px;
  margin: 0 auto;
  padding: var(--spacing-2xl) 0;
}

@media (max-width: 768px) {
  .section-header h1 {
    font-size: var(--font-size-2xl);
  }

  .section-footer {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-md) var(--spacing-sm);
  }

  .footer-slot.is-center {
    grid-column: 1 / -1;
    order: -1;
    justify-content: stretch;
  }

  .footer-slot.is-center .btn {
    width: 100%;
  }

  .completed-state {
    justify-content: center;
  }

  .footer-nav-link {
    max-width: 100%;
  }
}
</style>
