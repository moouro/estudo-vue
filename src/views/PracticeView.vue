<script setup lang="ts">
import { ref, computed } from 'vue'
import { modulesData } from '@/content'
import CodeEditor from '@/components/editor/CodeEditor.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import type { Exercise } from '@/types'

interface ExerciseWithContext extends Exercise {
  moduleId: string
  moduleName: string
  sectionTitle: string
}

const selectedModule = ref<string>('all')
const currentExerciseIndex = ref(0)
const score = ref(0)
const showSolution = ref(false)
const sessionExercises = ref<ExerciseWithContext[]>([])
const sessionStarted = ref(false)

const modules = computed(() => Object.entries(modulesData).map(([id, module]) => ({
  id,
  title: module.title,
  icon: module.icon,
})))

function startPracticeSession() {
  // Coleta todos os exercícios
  const allExercises: ExerciseWithContext[] = []

  Object.entries(modulesData).forEach(([moduleId, module]) => {
    if (selectedModule.value !== 'all' && selectedModule.value !== moduleId) {
      return
    }

    module.sections.forEach(section => {
      section.exercises.forEach(exercise => {
        allExercises.push({
          ...exercise,
          moduleId,
          moduleName: module.title,
          sectionTitle: section.title,
        })
      })
    })
  })

  // Embaralha e pega 10 aleatórios
  const shuffled = allExercises.sort(() => Math.random() - 0.5)
  sessionExercises.value = shuffled.slice(0, 10)

  currentExerciseIndex.value = 0
  score.value = 0
  showSolution.value = false
  sessionStarted.value = true
}

const currentExercise = computed(() => {
  return sessionExercises.value[currentExerciseIndex.value]
})

const progress = computed(() => {
  return Math.round((currentExerciseIndex.value / sessionExercises.value.length) * 100)
})

function checkAnswer() {
  if (!currentExercise.value) return

  score.value++
  setTimeout(nextExercise, 1500)
}

function nextExercise() {
  showSolution.value = false

  if (currentExerciseIndex.value < sessionExercises.value.length - 1) {
    currentExerciseIndex.value++
  } else {
    finishSession()
  }
}

function toggleSolution() {
  showSolution.value = !showSolution.value
}

function finishSession() {
  alert(`Sessão finalizada!\nPontuação: ${score.value}/${sessionExercises.value.length}`)
  sessionStarted.value = false
}
</script>

<template>
  <div class="practice-view animate-fade-in">
    <header class="practice-header">
      <h1 class="practice-title">
        <AppIcon name="code" :size="26" />
        <span>Modo de Prática</span>
      </h1>
      <p class="subtitle">
        Exercícios aleatórios de todos os módulos para revisar seu conhecimento
      </p>
    </header>

    <div v-if="!sessionStarted" class="setup-section">
      <div class="card setup-card">
        <h2>Configurar Sessão</h2>

        <div class="form-group">
          <label for="module-select">Filtrar por Módulo:</label>
          <select id="module-select" v-model="selectedModule" class="select-input">
            <option value="all">Todos os Módulos</option>
            <option
              v-for="module in modules"
              :key="module.id"
              :value="module.id"
            >
              {{ module.title }}
            </option>
          </select>
        </div>

        <p class="info-text">
          10 exercícios aleatórios serão selecionados
        </p>

        <button class="btn btn-primary btn-lg" @click="startPracticeSession">
          <AppIcon name="play" :size="16" />
          <span>Iniciar Prática</span>
        </button>
      </div>
    </div>

    <div v-else class="session-section">
      <div class="session-header">
        <div class="session-info">
          <span class="exercise-counter">
            Exercício {{ currentExerciseIndex + 1 }}/{{ sessionExercises.length }}
          </span>
          <span class="score">
            <AppIcon name="check" :size="15" />
            <span>Pontuação: {{ score }}/{{ currentExerciseIndex + 1 }}</span>
          </span>
        </div>

        <div class="progress-bar">
          <div class="progress-bar-fill" :style="{ width: `${progress}%` }" />
        </div>
      </div>

      <div v-if="currentExercise" class="exercise-section">
        <div class="exercise-header card">
          <div class="exercise-meta">
            <span class="module-tag">{{ currentExercise.moduleName }}</span>
            <span class="section-tag">{{ currentExercise.sectionTitle }}</span>
          </div>

          <h3 class="exercise-title">{{ currentExercise.title }}</h3>
          <p class="exercise-description">{{ currentExercise.description }}</p>

          <button class="btn btn-secondary btn-sm" @click="toggleSolution">
            <AppIcon :name="showSolution ? 'eye-off' : 'eye'" :size="15" />
            <span>{{ showSolution ? 'Esconder' : 'Ver' }} Solução</span>
          </button>
        </div>

        <div class="editor-section">
          <CodeEditor
            :initial-code="currentExercise.initialCode"
            :solution="currentExercise.solution"
            :validation="currentExercise.validation"
            :hints="currentExercise.hints"
            @complete="checkAnswer"
          />
        </div>

        <div v-if="showSolution" class="solution-card card">
          <h4 class="card-heading">
            <AppIcon name="lightbulb" :size="16" />
            <span>Solução:</span>
          </h4>
          <pre><code>{{ currentExercise.solution }}</code></pre>
        </div>

        <div class="hints-card card">
          <h4 class="card-heading">
            <AppIcon name="info" :size="16" />
            <span>Dicas:</span>
          </h4>
          <ul>
            <li v-for="(hint, index) in currentExercise.hints" :key="index">
              {{ hint }}
            </li>
          </ul>
        </div>

        <div class="actions">
          <button class="btn btn-secondary" @click="nextExercise">
            Pular →
          </button>
          <button class="btn btn-danger" @click="finishSession">
            Finalizar Sessão
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.practice-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

.practice-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.practice-header h1 {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-sm);
}

.subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

.setup-section {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-2xl);
}

.setup-card {
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.setup-card h2 {
  margin-bottom: var(--spacing-lg);
}

.form-group {
  margin-bottom: var(--spacing-lg);
  text-align: left;
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 600;
}

.select-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--font-size-base);
}

.info-text {
  margin: var(--spacing-lg) 0;
  color: var(--color-text-secondary);
}

.session-header {
  margin-bottom: var(--spacing-xl);
}

.session-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
  font-weight: 600;
}

.exercise-counter {
  color: var(--color-primary-light);
}

.score {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-success);
}

.card-heading {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.exercise-header {
  margin-bottom: var(--spacing-lg);
}

.exercise-meta {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.module-tag,
.section-tag {
  padding: var(--spacing-xs) var(--spacing-sm);
  background-color: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
}

.exercise-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-sm);
}

.exercise-description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}

.editor-section {
  margin-bottom: var(--spacing-lg);
}

.solution-card,
.hints-card {
  margin-bottom: var(--spacing-lg);
}

.solution-card pre {
  background-color: var(--color-bg-tertiary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  overflow-x: auto;
}

.hints-card ul {
  margin: var(--spacing-sm) 0 0 var(--spacing-lg);
}

.hints-card li {
  margin-bottom: var(--spacing-xs);
}

.actions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
}

@media (max-width: 768px) {
  .practice-view {
    padding: var(--spacing-lg);
  }

  .session-info {
    flex-direction: column;
    gap: var(--spacing-xs);
  }
}
</style>
