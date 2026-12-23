<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProgressStore } from '../stores/progressStore'
import { modulesData } from '../content'
import AppIcon from '@/components/common/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const moduleId = computed(() => route.params.moduleId as string)
const currentModule = computed(() => modulesData[moduleId.value])
const quiz = computed(() => currentModule.value?.quiz)

const currentQuestionIndex = ref(0)
const selectedAnswer = ref<number | null>(null)
const showResult = ref(false)
const answers = ref<Record<number, number>>({})
const quizCompleted = ref(false)

const currentQuestion = computed(() => {
  return quiz.value?.questions[currentQuestionIndex.value]
})

const progress = computed(() => {
  if (!quiz.value) return 0
  return Math.round((currentQuestionIndex.value / quiz.value.questions.length) * 100)
})

const score = computed(() => {
  if (!quiz.value) return { correct: 0, total: 0, percentage: 0 }
  
  let correct = 0
  quiz.value.questions.forEach((q, index) => {
    if (answers.value[index] === q.correctAnswer) {
      correct++
    }
  })
  
  return {
    correct,
    total: quiz.value.questions.length,
    percentage: Math.round((correct / quiz.value.questions.length) * 100)
  }
})

const passed = computed(() => {
  return quiz.value ? score.value.percentage >= quiz.value.passingScore : false
})

const selectAnswer = (index: number) => {
  if (!showResult.value) {
    selectedAnswer.value = index
  }
}

const submitAnswer = () => {
  if (selectedAnswer.value === null) return
  
  answers.value[currentQuestionIndex.value] = selectedAnswer.value
  showResult.value = true
}

const nextQuestion = () => {
  if (quiz.value && currentQuestionIndex.value < quiz.value.questions.length - 1) {
    currentQuestionIndex.value++
    selectedAnswer.value = null
    showResult.value = false
  } else {
    // Quiz finalizado
    quizCompleted.value = true
    progressStore.completeQuiz(moduleId.value, score.value.correct, score.value.total)
  }
}

const restartQuiz = () => {
  currentQuestionIndex.value = 0
  selectedAnswer.value = null
  showResult.value = false
  answers.value = {}
  quizCompleted.value = false
}

const goBackToModule = () => {
  router.push(`/modulo/${moduleId.value}`)
}
</script>

<template>
  <div v-if="quiz" class="quiz-view animate-fade-in">
    <!-- Quiz em Progresso -->
    <div v-if="!quizCompleted" class="quiz-content">
      <header class="quiz-header">
        <h1>{{ quiz.title }}</h1>
        <div class="quiz-progress">
          <div class="progress-bar">
            <div class="progress-bar-fill" :style="{ width: `${progress}%` }" />
          </div>
          <span class="progress-text">
            Questão {{ currentQuestionIndex + 1 }} de {{ quiz.questions.length }}
          </span>
        </div>
      </header>

      <div v-if="currentQuestion" class="question-card card">
        <h2 class="question-text">
          {{ currentQuestion.question }}
        </h2>
        
        <div class="options-list">
          <button
            v-for="(option, index) in currentQuestion.options"
            :key="index"
            class="option-btn"
            :class="{
              selected: selectedAnswer === index,
              correct: showResult && index === currentQuestion.correctAnswer,
              incorrect: showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer
            }"
            :disabled="showResult"
            @click="selectAnswer(index)"
          >
            <span class="option-letter">{{ String.fromCharCode(65 + index) }}</span>
            <span class="option-text">{{ option }}</span>
          </button>
        </div>

        <div v-if="showResult" class="result-feedback">
          <div
            class="feedback-card"
            :class="{ success: selectedAnswer === currentQuestion.correctAnswer, error: selectedAnswer !== currentQuestion.correctAnswer }"
          >
            <span class="feedback-icon">
              <AppIcon
                :name="selectedAnswer === currentQuestion.correctAnswer ? 'check' : 'x'"
                :size="18"
              />
            </span>
            <div>
              <strong>
                {{ selectedAnswer === currentQuestion.correctAnswer ? 'Correto!' : 'Incorreto!' }}
              </strong>
              <p>{{ currentQuestion.explanation }}</p>
            </div>
          </div>
        </div>

        <div class="question-actions">
          <button
            v-if="!showResult"
            class="btn btn-primary"
            :disabled="selectedAnswer === null"
            @click="submitAnswer"
          >
            Confirmar Resposta
          </button>
          <button
            v-else
            class="btn btn-primary"
            @click="nextQuestion"
          >
            {{ currentQuestionIndex < quiz.questions.length - 1 ? 'Próxima Questão →' : 'Ver Resultado' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Resultado Final -->
    <div v-else class="quiz-result">
      <div class="result-card card" :class="{ passed, failed: !passed }">
        <span class="result-icon">
          <AppIcon :name="passed ? 'trophy' : 'book'" :size="36" />
        </span>
        <h1>{{ passed ? 'Parabéns!' : 'Continue Praticando!' }}</h1>
        <p class="result-message">
          {{ passed
            ? 'Você dominou os conceitos deste módulo!'
            : 'Revise o conteúdo e tente novamente.'
          }}
        </p>
        
        <div class="score-display">
          <div class="score-circle" :class="{ passed }">
            <span class="score-value">{{ score.percentage }}%</span>
          </div>
          <p class="score-detail">
            {{ score.correct }} de {{ score.total }} questões corretas
          </p>
          <p class="passing-info">
            Mínimo para aprovação: {{ quiz.passingScore }}%
          </p>
        </div>

        <div class="result-actions">
          <button class="btn btn-secondary" @click="restartQuiz">
            Tentar Novamente
          </button>
          <button class="btn btn-primary" @click="goBackToModule">
            Voltar ao Módulo
          </button>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="quiz-not-found">
    <h1>Quiz não encontrado</h1>
    <router-link :to="`/modulo/${moduleId}`" class="btn btn-primary">
      Voltar ao Módulo
    </router-link>
  </div>
</template>

<style scoped>
.quiz-view {
  max-width: 700px;
  margin: 0 auto;
}

.quiz-header {
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.quiz-header h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-lg);
}

.quiz-progress {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  align-items: center;
}

.quiz-progress .progress-bar {
  width: 100%;
  height: 8px;
}

.progress-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.question-card {
  padding: var(--spacing-xl);
}

.question-text {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-xl);
  line-height: 1.4;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.option-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  background-color: var(--color-bg-tertiary);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: left;
  transition: all var(--transition-fast);
}

.option-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
}

.option-btn.selected {
  border-color: var(--color-primary);
  background-color: rgba(99, 102, 241, 0.1);
}

.option-btn.correct {
  border-color: var(--color-success);
  background-color: rgba(16, 185, 129, 0.1);
}

.option-btn.incorrect {
  border-color: var(--color-error);
  background-color: rgba(239, 68, 68, 0.1);
}

.option-btn:disabled {
  cursor: not-allowed;
}

.option-letter {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--color-bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  flex-shrink: 0;
}

.option-text {
  color: var(--color-text-primary);
}

.result-feedback {
  margin-bottom: var(--spacing-xl);
}

.feedback-card {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
}

.feedback-card.success {
  background-color: rgba(16, 185, 129, 0.1);
  border: 1px solid var(--color-success);
}

.feedback-card.error {
  background-color: rgba(239, 68, 68, 0.1);
  border: 1px solid var(--color-error);
}

.feedback-icon {
  font-size: 1.5rem;
}

.feedback-card p {
  margin: var(--spacing-xs) 0 0;
  font-size: var(--font-size-sm);
}

.question-actions {
  text-align: center;
}

/* Resultado */
.quiz-result {
  display: flex;
  justify-content: center;
}

.result-card {
  max-width: 400px;
  text-align: center;
  padding: var(--spacing-2xl);
}

.result-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: var(--spacing-lg);
}

.result-card h2 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-sm);
}

.result-message {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
}

.score-display {
  margin-bottom: var(--spacing-xl);
}

.score-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: var(--color-bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-md);
  border: 4px solid var(--color-error);
}

.score-circle.passed {
  border-color: var(--color-success);
}

.score-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
}

.score-detail {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}

.passing-info {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.result-actions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
}

.quiz-not-found {
  text-align: center;
  padding: var(--spacing-2xl);
}
</style>
