<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProgressStore } from '../stores/progressStore'
import { modulesData } from '../content'
import CodeEditor from '../components/editor/CodeEditor.vue'
import LessonContent from '../components/lesson/LessonContent.vue'
import { useConfetti } from '../composables/useConfetti'
import { useSectionNavigation } from '../composables/useKeyboardShortcuts'

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()
const { celebrateSection } = useConfetti()

const moduleId = computed(() => route.params.moduleId as string)
const sectionId = computed(() => route.params.sectionId as string)

const currentModule = computed(() => modulesData[moduleId.value])
const currentSection = computed(() => {
  return currentModule.value?.sections.find(s => s.id === sectionId.value)
})

const currentTab = ref<'content' | 'exercises' | 'project'>('content')
const currentExerciseIndex = ref(0)

const currentExercise = computed(() => {
  return currentSection.value?.exercises[currentExerciseIndex.value]
})

const sectionIndex = computed(() => {
  return currentModule.value?.sections.findIndex(s => s.id === sectionId.value) || 0
})

const hasNextSection = computed(() => {
  return sectionIndex.value < (currentModule.value?.sections.length || 0) - 1
})

const hasPrevSection = computed(() => {
  return sectionIndex.value > 0
})

onMounted(() => {
  progressStore.setCurrentPosition(moduleId.value, sectionId.value)
})

const goToNextSection = () => {
  if (hasNextSection.value && currentModule.value) {
    const nextSection = currentModule.value.sections[sectionIndex.value + 1]
    if (nextSection) {
      router.push(`/modulo/${moduleId.value}/secao/${nextSection.id}`)
    }
  }
}

const goToPrevSection = () => {
  if (hasPrevSection.value && currentModule.value) {
    const prevSection = currentModule.value.sections[sectionIndex.value - 1]
    if (prevSection) {
      router.push(`/modulo/${moduleId.value}/secao/${prevSection.id}`)
    }
  }
}

// Keyboard navigation
useSectionNavigation(
  sectionIndex.value,
  currentModule.value?.sections.length || 0,
  (direction) => {
    if (direction === 'next') {
      goToNextSection()
    } else {
      goToPrevSection()
    }
  }
)

const goToNextExercise = () => {
  if (currentSection.value && currentExerciseIndex.value < currentSection.value.exercises.length - 1) {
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

    // Auto-advance to next exercise
    if (currentExerciseIndex.value < currentSection.value.exercises.length - 1) {
      setTimeout(() => {
        currentExerciseIndex.value++
      }, 1500)
    }
  }
}

const goToProject = () => {
  if (currentSection.value) {
    router.push(`/modulo/${moduleId.value}/projeto/${currentSection.value.project.id}`)
  }
}

const isSectionCompleted = computed(() => {
  const sectionProgress = progressStore.getSectionProgress(moduleId.value, sectionId.value)
  return sectionProgress?.completed || false
})

const completeCurrentSection = () => {
  if (currentSection.value) {
    const totalExercises = currentSection.value.exercises.length
    const completedExercises = progressStore.getSectionProgress(moduleId.value, sectionId.value)?.exercisesCompleted || totalExercises

    progressStore.completeSection(moduleId.value, sectionId.value, completedExercises, totalExercises)

    // 🎉 Confetti ao completar seção!
    celebrateSection()

    // Avança para próxima seção ou volta ao módulo
    setTimeout(() => {
      if (hasNextSection.value) {
        goToNextSection()
      } else {
        router.push(`/modulo/${moduleId.value}`)
      }
    }, 1000)
  }
}
</script>

<template>
  <div v-if="currentSection" class="section-view animate-fade-in">
    <!-- Header da Seção -->
    <header class="section-header">
      <div class="section-nav">
        <button
          class="nav-btn"
          :disabled="!hasPrevSection"
          @click="goToPrevSection"
        >
          ← Anterior
        </button>
        <span class="section-position">
          Seção {{ sectionIndex + 1 }} de {{ currentModule?.sections.length }}
        </span>
        <button
          class="nav-btn"
          :disabled="!hasNextSection"
          @click="goToNextSection"
        >
          Próxima →
        </button>
      </div>
      <h1>{{ currentSection.title }}</h1>
      <p>{{ currentSection.description }}</p>
    </header>

    <!-- Tabs -->
    <div class="section-tabs">
      <button
        class="tab-btn"
        :class="{ active: currentTab === 'content' }"
        @click="currentTab = 'content'"
      >
        📖 Conteúdo
      </button>
      <button
        class="tab-btn"
        :class="{ active: currentTab === 'exercises' }"
        @click="currentTab = 'exercises'"
      >
        ✏️ Exercícios ({{ currentSection.exercises.length }})
      </button>
      <button
        class="tab-btn"
        :class="{ active: currentTab === 'project' }"
        @click="currentTab = 'project'"
      >
        🚀 Projeto
      </button>
    </div>

    <!-- Conteúdo da Tab -->
    <div class="tab-content">
      <!-- Tab: Conteúdo -->
      <div v-if="currentTab === 'content'" class="content-tab">
        <LessonContent :content="currentSection.content" />

        <div class="content-actions">
          <button class="btn btn-primary" @click="currentTab = 'exercises'">
            Praticar com Exercícios →
          </button>
        </div>
      </div>

      <!-- Tab: Exercícios -->
      <div v-else-if="currentTab === 'exercises'" class="exercises-tab">
        <div class="exercise-nav">
          <button
            class="btn btn-secondary btn-sm"
            :disabled="currentExerciseIndex === 0"
            @click="goToPrevExercise"
          >
            ← Anterior
          </button>
          <span class="exercise-counter">
            Exercício {{ currentExerciseIndex + 1 }} de {{ currentSection.exercises.length }}
          </span>
          <button
            class="btn btn-secondary btn-sm"
            :disabled="currentExerciseIndex === currentSection.exercises.length - 1"
            @click="goToNextExercise"
          >
            Próximo →
          </button>
        </div>

        <div v-if="currentExercise" class="exercise-content">
          <div class="exercise-header">
            <h3>{{ currentExercise.title }}</h3>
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

      <!-- Tab: Projeto -->
      <div v-else-if="currentTab === 'project'" class="project-tab">
        <div class="project-preview card">
          <span class="project-icon">🚀</span>
          <h3>{{ currentSection.project.title }}</h3>
          <p>{{ currentSection.project.description }}</p>

          <h4>Objetivos</h4>
          <ul class="objectives-list">
            <li v-for="objective in currentSection.project.objectives" :key="objective">
              {{ objective }}
            </li>
          </ul>

          <div class="project-actions">
            <button class="btn btn-primary" @click="goToProject">
              Começar Projeto →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Botão de Conclusão da Seção -->
    <div class="section-footer">
      <button
        v-if="!isSectionCompleted"
        class="btn btn-success btn-lg"
        @click="completeCurrentSection"
      >
        ✓ Concluir Seção
      </button>
      <div v-else class="completion-badge">
        <span class="badge-icon">✓</span>
        <span>Seção Concluída</span>
      </div>

      <button
        v-if="hasNextSection"
        class="btn btn-primary"
        @click="goToNextSection"
      >
        Próxima Seção →
      </button>
      <router-link
        v-else
        :to="`/modulo/${moduleId}`"
        class="btn btn-primary"
      >
        Voltar ao Módulo
      </router-link>
    </div>
  </div>

  <div v-else class="section-not-found">
    <h2>Seção não encontrada</h2>
    <router-link :to="`/modulo/${moduleId}`" class="btn btn-primary">
      Voltar ao Módulo
    </router-link>
  </div>
</template>

<style scoped>
.section-view {
  max-width: 900px;
  margin: 0 auto;
}

.section-header {
  margin-bottom: var(--spacing-xl);
}

.section-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}

.nav-btn {
  background: none;
  border: none;
  color: var(--color-primary-light);
  cursor: pointer;
  font-size: var(--font-size-sm);
  padding: var(--spacing-sm);
  transition: color var(--transition-fast);
}

.nav-btn:hover:not(:disabled) {
  color: var(--color-primary);
}

.nav-btn:disabled {
  color: var(--color-text-muted);
  cursor: not-allowed;
}

.section-position {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.section-header h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-sm);
}

.section-header p {
  color: var(--color-text-secondary);
  margin: 0;
}

.section-tabs {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-bg-tertiary);
  padding-bottom: var(--spacing-sm);
}

.tab-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: none;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  font-size: var(--font-size-md);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  transition: all var(--transition-fast);
}

.tab-btn:hover {
  color: var(--color-text-primary);
  background-color: var(--color-bg-tertiary);
}

.tab-btn.active {
  color: var(--color-primary-light);
  background-color: var(--color-bg-tertiary);
  font-weight: 500;
}

.tab-content {
  min-height: 400px;
}

.content-tab {
  padding: var(--spacing-lg);
  background-color: var(--color-bg-card);
  border-radius: var(--radius-lg);
}

.content-actions {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-bg-tertiary);
  text-align: right;
}

.exercise-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}

.exercise-counter {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.exercise-header {
  margin-bottom: var(--spacing-lg);
}

.exercise-header h3 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-sm);
}

.exercise-header p {
  color: var(--color-text-secondary);
}

.project-tab {
  display: flex;
  justify-content: center;
}

.project-preview {
  max-width: 500px;
  text-align: center;
}

.project-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.project-preview h3 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-sm);
}

.project-preview > p {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.project-preview h4 {
  font-size: var(--font-size-md);
  text-align: left;
  margin-bottom: var(--spacing-sm);
}

.objectives-list {
  text-align: left;
  list-style: none;
  margin-bottom: var(--spacing-xl);
}

.objectives-list li {
  position: relative;
  padding-left: var(--spacing-lg);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-secondary);
}

.objectives-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--color-success);
}

.section-not-found {
  text-align: center;
  padding: var(--spacing-2xl);
}

.section-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: var(--spacing-2xl);
  padding-top: var(--spacing-xl);
  border-top: 2px solid var(--color-bg-tertiary);
}

.btn-lg {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.btn-success {
  background: linear-gradient(135deg, #42b883, #35a372);
  border-color: #42b883;
}

.btn-success:hover {
  background: linear-gradient(135deg, #35a372, #2d8f5f);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.3);
}

.completion-badge {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  background: linear-gradient(135deg, rgba(66, 184, 131, 0.1), rgba(53, 163, 114, 0.1));
  border: 2px solid #42b883;
  border-radius: var(--radius-lg);
  color: #42b883;
  font-weight: 600;
}

.badge-icon {
  font-size: var(--font-size-xl);
}

.project-actions {
  margin-top: var(--spacing-lg);
}
</style>
