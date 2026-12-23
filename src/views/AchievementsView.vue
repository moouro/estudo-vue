<script setup lang="ts">
import { computed } from 'vue'
import { useProgressStore } from '@/stores/progressStore'
import { ACHIEVEMENTS } from '@/config/achievements'
import AchievementBadge from '@/components/common/AchievementBadge.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import type { AchievementCategory } from '@/types'

const progressStore = useProgressStore()

const unlockedIds = computed(() =>
  progressStore.progress.achievements.map(a => a.achievementId)
)

const achievementsByCategory = computed(() => {
  const byCategory: Record<AchievementCategory, typeof ACHIEVEMENTS> = {
    progress: [],
    mastery: [],
    consistency: [],
    completion: [],
  }

  ACHIEVEMENTS.forEach(achievement => {
    byCategory[achievement.category].push(achievement)
  })

  return byCategory
})

const stats = computed(() => ({
  total: ACHIEVEMENTS.length,
  unlocked: progressStore.totalAchievements,
  points: progressStore.totalPoints,
  percentage: Math.round((progressStore.totalAchievements / ACHIEVEMENTS.length) * 100),
}))

const categoryNames: Record<AchievementCategory, string> = {
  progress: 'Progresso',
  mastery: 'Maestria',
  consistency: 'Consistência',
  completion: 'Conclusão',
}

function getUnlockedAt(achievementId: string): string | undefined {
  return progressStore.progress.achievements.find(
    a => a.achievementId === achievementId
  )?.unlockedAt
}
</script>

<template>
  <div class="achievements-view animate-fade-in">
    <header class="achievements-header">
      <h1 class="achievements-title">
        <AppIcon name="trophy" :size="26" />
        <span>Conquistas</span>
      </h1>
      <p class="subtitle">
        Desbloqueie conquistas completando módulos, exercícios e desafios!
      </p>
    </header>

    <section class="stats-section">
      <div class="stat-card">
        <span class="stat-icon"><AppIcon name="target" :size="24" /></span>
        <div>
          <div class="stat-value">{{ stats.unlocked }}/{{ stats.total }}</div>
          <div class="stat-label">Desbloqueadas</div>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon"><AppIcon name="star" :size="24" /></span>
        <div>
          <div class="stat-value">{{ stats.points }}</div>
          <div class="stat-label">Pontos</div>
        </div>
      </div>

      <div class="stat-card">
        <span class="stat-icon"><AppIcon name="bar-chart" :size="24" /></span>
        <div>
          <div class="stat-value">{{ stats.percentage }}%</div>
          <div class="stat-label">Progresso</div>
        </div>
      </div>
    </section>

    <div class="progress-bar-container">
      <div class="progress-bar">
        <div
          class="progress-bar-fill"
          :style="{ width: `${stats.percentage}%` }"
        />
      </div>
    </div>

    <section
      v-for="(category, key) in achievementsByCategory"
      :key="key"
      class="category-section"
    >
      <h2 class="category-title">
        {{ categoryNames[key as AchievementCategory] }}
      </h2>

      <div class="achievements-grid">
        <AchievementBadge
          v-for="achievement in category"
          :key="achievement.id"
          :achievement="achievement"
          :unlocked="unlockedIds.includes(achievement.id)"
          :unlocked-at="getUnlockedAt(achievement.id)"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.achievements-view {
  max-width: 1000px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

.achievements-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.achievements-header h1 {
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

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.stat-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.stat-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
}

.stat-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-primary-light);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.progress-bar-container {
  margin-bottom: var(--spacing-2xl);
}

.category-section {
  margin-bottom: var(--spacing-2xl);
}

.category-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-sm);
  border-bottom: 2px solid var(--color-border);
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-lg);
}

@media (max-width: 768px) {
  .achievements-view {
    padding: var(--spacing-lg);
  }

  .achievements-grid {
    grid-template-columns: 1fr;
  }
}
</style>
