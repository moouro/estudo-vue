<script setup lang="ts">
import type { AchievementDefinition } from '@/types'
import AppIcon from '@/components/common/AppIcon.vue'

interface Props {
  achievement: AchievementDefinition
  unlocked: boolean
  unlockedAt?: string
}

const props = defineProps<Props>()

const categoryColors: Record<string, string> = {
  progress: '#42b883',
  mastery: '#f59e0b',
  consistency: '#8b5cf6',
  completion: '#3b82f6',
}

const categoryColor = categoryColors[props.achievement.category]
</script>

<template>
  <div
    class="achievement-badge"
    :class="{ locked: !unlocked }"
    :style="{ '--category-color': categoryColor }"
  >
    <div class="badge-icon">
      <AppIcon :name="unlocked ? achievement.icon : 'lock'" :size="28" />
    </div>
    <div class="badge-content">
      <h3 class="badge-title">{{ achievement.title }}</h3>
      <p class="badge-description">{{ achievement.description }}</p>
      <div class="badge-footer">
        <span class="badge-points">{{ achievement.points }} pts</span>
        <span v-if="unlocked && unlockedAt" class="badge-date">
          {{ new Date(unlockedAt).toLocaleDateString('pt-BR') }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.achievement-badge {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 2px solid var(--category-color);
  transition: all 0.3s ease;
}

.achievement-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.achievement-badge.locked {
  opacity: 0.4;
  border-color: var(--color-border);
  filter: grayscale(1);
}

.badge-icon {
  font-size: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 60px;
}

.badge-content {
  flex: 1;
}

.badge-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}

.badge-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}

.badge-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge-points {
  font-weight: 600;
  color: var(--category-color);
  font-size: var(--font-size-sm);
}

.badge-date {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .badge-icon {
    font-size: 2rem;
    min-width: 40px;
  }
}
</style>
