<script setup lang="ts">
import { computed } from 'vue'
import { useProgressStore } from '@/stores/progressStore'
import { useRouter } from 'vue-router'

const progressStore = useProgressStore()
const router = useRouter()

const stats = computed(() => progressStore.getDashboardStats())
const lastSection = computed(() => progressStore.lastAccessedSection)

const continueWhereStopped = () => {
  if (lastSection.value) {
    router.push(`/modulo/${lastSection.value.moduleId}/secao/${lastSection.value.sectionId}`)
  }
}

// Calcula o círculo SVG para o progresso
const circleProgress = computed(() => {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const progress = stats.value.overallProgress
  const offset = circumference - (progress / 100) * circumference

  return {
    circumference,
    offset,
    radius,
  }
})
</script>

<template>
  <div class="progress-dashboard">
    <div class="dashboard-header">
      <h2 class="dashboard-title">📊 Seu Progresso</h2>
      <button
        v-if="lastSection"
        class="btn btn-primary continue-btn"
        @click="continueWhereStopped"
      >
        ▶️ Continuar de onde parou
      </button>
    </div>

    <div class="dashboard-grid">
      <!-- Circular Progress Chart -->
      <div class="dashboard-card circular-progress-card">
        <h3>Progresso Geral</h3>
        <div class="circular-progress">
          <svg viewBox="0 0 160 160">
            <!-- Background circle -->
            <circle
              cx="80"
              cy="80"
              :r="circleProgress.radius"
              fill="none"
              stroke="var(--color-border)"
              stroke-width="12"
            />
            <!-- Progress circle -->
            <circle
              cx="80"
              cy="80"
              :r="circleProgress.radius"
              fill="none"
              stroke="var(--color-vue)"
              stroke-width="12"
              stroke-linecap="round"
              :stroke-dasharray="circleProgress.circumference"
              :stroke-dashoffset="circleProgress.offset"
              transform="rotate(-90 80 80)"
              class="progress-circle"
            />
          </svg>
          <div class="progress-text">
            <span class="progress-value">{{ stats.overallProgress }}%</span>
            <span class="progress-label">completo</span>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="dashboard-card stats-card">
        <div class="stat-item">
          <span class="stat-icon">📚</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.completedModules }}/{{ stats.totalModules }}</span>
            <span class="stat-label">Módulos</span>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon">✅</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.totalSectionsCompleted }}</span>
            <span class="stat-label">Seções</span>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon">💪</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.totalExercisesCompleted }}</span>
            <span class="stat-label">Exercícios</span>
          </div>
        </div>
      </div>

      <div class="dashboard-card stats-card">
        <div class="stat-item">
          <span class="stat-icon">🎯</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.totalProjectsCompleted }}</span>
            <span class="stat-label">Projetos</span>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon">🏆</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.achievements }}</span>
            <span class="stat-label">Conquistas</span>
          </div>
        </div>
        <div class="stat-item">
          <span class="stat-icon">⭐</span>
          <div class="stat-content">
            <span class="stat-value">{{ stats.totalPoints }}</span>
            <span class="stat-label">Pontos</span>
          </div>
        </div>
      </div>

      <!-- Current Streak -->
      <div class="dashboard-card streak-card">
        <h3>🔥 Sequência Atual</h3>
        <div class="streak-content">
          <span class="streak-number">{{ stats.currentStreak }}</span>
          <span class="streak-label">dias seguidos</span>
        </div>
        <p class="streak-message">
          {{ stats.currentStreak > 0
            ? 'Continue assim! Volte amanhã para manter sua sequência.'
            : 'Comece sua sequência hoje!' }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.progress-dashboard {
  margin: var(--spacing-2xl) 0;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.dashboard-title {
  font-size: var(--font-size-2xl);
  margin: 0;
}

.continue-btn {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(66, 184, 131, 0.4);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 0 0 8px rgba(66, 184, 131, 0);
  }
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.dashboard-card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  transition: all 0.3s ease;
}

.dashboard-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border-color: var(--color-vue);
}

.dashboard-card h3 {
  margin: 0 0 var(--spacing-lg) 0;
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
}

/* Circular Progress */
.circular-progress-card {
  grid-column: span 1;
}

.circular-progress {
  position: relative;
  width: 160px;
  height: 160px;
  margin: 0 auto;
}

.circular-progress svg {
  width: 100%;
  height: 100%;
}

.progress-circle {
  transition: stroke-dashoffset 1s ease;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.progress-value {
  display: block;
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-vue-text);
  line-height: 1;
}

.progress-label {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
}

/* Stats Cards */
.stats-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-sm);
  background: var(--color-bg-primary);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
}

.stat-item:hover {
  background: var(--color-bg-tertiary);
  transform: translateX(4px);
}

.stat-icon {
  font-size: var(--font-size-2xl);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.stat-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.stat-value {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
}

/* Streak Card */
.streak-card {
  background: linear-gradient(135deg, var(--color-vue) 0%, var(--color-vue-dark) 100%);
  color: white;
  text-align: center;
}

.streak-card h3 {
  color: white;
  margin-bottom: var(--spacing-md);
}

.streak-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: var(--spacing-lg) 0;
}

.streak-number {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}

.streak-label {
  font-size: var(--font-size-sm);
  opacity: 0.9;
  margin-top: var(--spacing-xs);
}

.streak-message {
  font-size: var(--font-size-sm);
  opacity: 0.9;
  margin: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    align-items: stretch;
  }

  .continue-btn {
    width: 100%;
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
