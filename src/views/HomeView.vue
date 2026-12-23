<script setup lang="ts">
import { computed } from 'vue'
import { useProgressStore } from '@/stores/progressStore'
import { MODULES_CONFIG } from '@/config'
import { modulesData } from '@/content'
import AppIcon, { type IconName } from '@/components/common/AppIcon.vue'

const progressStore = useProgressStore()

const totals = computed(() => {
  const modulesList = Object.values(modulesData)
  const sections = modulesList.reduce((sum, m) => sum + m.sections.length, 0)
  const exercises = modulesList.reduce(
    (sum, m) => sum + m.sections.reduce((acc, s) => acc + s.exercises.length, 0),
    0
  )
  const projects = modulesList.reduce(
    (sum, m) => sum + m.sections.filter((s) => Boolean(s.project)).length,
    0
  )

  return {
    modules: modulesList.length,
    sections,
    exercises,
    projects,
  }
})

const completedSectionsCount = computed(() => {
  return MODULES_CONFIG.reduce((sum, config) => {
    const modProgress = progressStore.getModuleProgress(config.id)
    if (!modProgress) return sum
    return sum + Object.values(modProgress.sections).filter((s) => s.completed).length
  }, 0)
})

const hasProgress = computed(() => {
  return completedSectionsCount.value > 0 || progressStore.overallProgress > 0
})

const isAllCompleted = computed(() => {
  return totals.value.sections > 0 && completedSectionsCount.value >= totals.value.sections
})

const resumeTarget = computed(() => {
  const last = progressStore.lastAccessedSection
  if (last && !progressStore.getSectionProgress(last.moduleId, last.sectionId)?.completed) {
    const mod = modulesData[last.moduleId]
    const section = mod?.sections.find((s) => s.id === last.sectionId)
    if (mod && section) {
      return {
        moduleId: mod.id,
        moduleTitle: mod.title,
        sectionId: section.id,
        sectionTitle: section.title,
        to: `/modulo/${mod.id}/secao/${section.id}`,
      }
    }
  }

  for (const config of MODULES_CONFIG) {
    const mod = modulesData[config.id]
    if (!mod) continue
    const firstIncomplete = mod.sections.find(
      (section) => !progressStore.getSectionProgress(config.id, section.id)?.completed
    )
    if (firstIncomplete) {
      return {
        moduleId: mod.id,
        moduleTitle: mod.title,
        sectionId: firstIncomplete.id,
        sectionTitle: firstIncomplete.title,
        to: `/modulo/${mod.id}/secao/${firstIncomplete.id}`,
      }
    }
  }

  const firstMod = MODULES_CONFIG[0] ? modulesData[MODULES_CONFIG[0].id] : undefined
  const firstSection = firstMod?.sections[0]
  if (firstMod && firstSection) {
    return {
      moduleId: firstMod.id,
      moduleTitle: firstMod.title,
      sectionId: firstSection.id,
      sectionTitle: firstSection.title,
      to: `/modulo/${firstMod.id}/secao/${firstSection.id}`,
    }
  }

  return null
})

const getModuleCompletedSections = (moduleId: string) => {
  const modProgress = progressStore.getModuleProgress(moduleId)
  if (!modProgress) return 0
  return Object.values(modProgress.sections).filter((s) => s.completed).length
}

const getModulePercent = (moduleId: string) => {
  return progressStore.getModuleProgress(moduleId)?.progress || 0
}

const getModuleStatus = (moduleId: string): 'completed' | 'in-progress' | 'idle' => {
  const percent = getModulePercent(moduleId)
  const modProgress = progressStore.getModuleProgress(moduleId)
  if (modProgress?.completed || percent >= 100) return 'completed'
  if (percent > 0 || getModuleCompletedSections(moduleId) > 0) return 'in-progress'
  return 'idle'
}

const getModuleIcon = (icon: string): IconName => {
  if (icon === 'layers' || icon === 'compass') return icon
  return 'book'
}

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')
</script>

<template>
  <div class="study-home">
    <!-- Cabeçalho direto -->
    <header class="home-header">
      <h1>Vue na Prática</h1>
      <p class="home-lead">
        Reatividade, componentes, Router e Pinia no navegador. Progresso salvo localmente, sem conta e sem servidor.
      </p>
      <dl class="home-metrics tabular-nums">
        <div class="metric-item">
          <dt>Módulos</dt>
          <dd>{{ totals.modules }}</dd>
        </div>
        <div class="metric-item">
          <dt>Seções</dt>
          <dd>{{ totals.sections }}</dd>
        </div>
        <div class="metric-item">
          <dt>Exercícios</dt>
          <dd>{{ totals.exercises }}</dd>
        </div>
        <div class="metric-item">
          <dt>Projetos</dt>
          <dd>{{ totals.projects }}</dd>
        </div>
      </dl>
    </header>

    <!-- Painel de retomada / primeiro acesso -->
    <section
      class="resume-panel"
      :class="{ 'is-empty': !hasProgress, 'is-complete': isAllCompleted }"
      aria-labelledby="resume-heading"
    >
      <template v-if="!hasProgress && resumeTarget">
        <div class="resume-top">
          <span class="resume-eyebrow">Começar</span>
          <span class="resume-meta tabular-nums">0 de {{ totals.sections }} seções</span>
        </div>
        <div class="resume-body">
          <div class="resume-copy">
            <h2 id="resume-heading">{{ resumeTarget.moduleTitle }}: {{ resumeTarget.sectionTitle }}</h2>
            <p>
              Parte da base em HTML, CSS, JavaScript e TypeScript. A primeira seção abre direto na Composition API.
            </p>
          </div>
          <div class="resume-actions">
            <router-link :to="resumeTarget.to" class="btn btn-primary">
              <span>Iniciar primeira seção</span>
              <AppIcon name="arrow-right" :size="16" />
            </router-link>
            <router-link to="/pre-requisitos" class="btn btn-secondary">
              Ver pré-requisitos
            </router-link>
          </div>
        </div>
      </template>

      <template v-else-if="isAllCompleted">
        <div class="resume-top">
          <span class="resume-eyebrow is-accent">
            <AppIcon name="check" :size="14" />
            Grade concluída
          </span>
          <span class="resume-meta tabular-nums">
            {{ completedSectionsCount }} de {{ totals.sections }} seções · 100%
          </span>
        </div>
        <div class="progress-bar resume-bar">
          <div class="progress-bar-fill" style="width: 100%" />
        </div>
        <div class="resume-body">
          <div class="resume-copy">
            <h2 id="resume-heading">Todas as seções Vue foram marcadas como concluídas</h2>
            <p>Use o modo de prática para revisar exercícios aleatórios dos dois módulos.</p>
          </div>
          <div class="resume-actions">
            <router-link to="/pratica" class="btn btn-primary">
              <span>Abrir prática</span>
              <AppIcon name="arrow-right" :size="16" />
            </router-link>
          </div>
        </div>
      </template>

      <template v-else-if="resumeTarget">
        <div class="resume-top">
          <span class="resume-eyebrow is-accent">Continuar de onde parou</span>
          <span class="resume-meta tabular-nums">
            {{ completedSectionsCount }} de {{ totals.sections }} seções · {{ progressStore.overallProgress }}%
          </span>
        </div>
        <div class="progress-bar resume-bar">
          <div
            class="progress-bar-fill"
            :style="{ width: `${progressStore.overallProgress}%` }"
          />
        </div>
        <div class="resume-body">
          <div class="resume-copy">
            <p class="resume-module">{{ resumeTarget.moduleTitle }}</p>
            <h2 id="resume-heading">{{ resumeTarget.sectionTitle }}</h2>
          </div>
          <div class="resume-actions">
            <router-link :to="resumeTarget.to" class="btn btn-primary">
              <span>Continuar seção</span>
              <AppIcon name="arrow-right" :size="16" />
            </router-link>
          </div>
        </div>
      </template>
    </section>

    <!-- Lista de módulos -->
    <section class="modules-section" aria-labelledby="modules-heading">
      <div class="section-header">
        <h2 id="modules-heading">Módulos</h2>
        <router-link to="/pre-requisitos" class="section-link">
          Pré-requisitos
        </router-link>
      </div>

      <ol class="modules-list">
        <li
          v-for="(module, index) in MODULES_CONFIG"
          :key="module.id"
          class="module-item"
          :class="`status-${getModuleStatus(module.id)}`"
        >
          <router-link :to="`/modulo/${module.id}`" class="module-item-link">
            <div class="module-index">
              <span class="index-num">{{ formatIndex(index) }}</span>
              <AppIcon :name="getModuleIcon(module.icon)" :size="18" class="module-icon" />
            </div>

            <div class="module-main">
              <div class="module-head">
                <h3>{{ module.title }}</h3>
                <span
                  class="module-state"
                  :class="`is-${getModuleStatus(module.id)}`"
                >
                  <AppIcon
                    v-if="getModuleStatus(module.id) === 'completed'"
                    name="check"
                    :size="13"
                  />
                  {{
                    getModuleStatus(module.id) === 'completed'
                      ? 'Concluído'
                      : getModuleStatus(module.id) === 'in-progress'
                        ? 'Em andamento'
                        : 'Não iniciado'
                  }}
                </span>
              </div>

              <p class="module-desc">{{ module.description }}</p>

              <p class="module-topics">
                {{ module.topics.join(' · ') }}
              </p>

              <div class="module-bottom">
                <span class="module-counts tabular-nums">
                  {{ module.sectionsCount }} seções · {{ module.exercisesCount }} exercícios · {{ module.projectsCount }} projetos
                </span>

                <div class="module-progress-wrap">
                  <template v-if="getModuleStatus(module.id) !== 'idle'">
                    <div class="progress-bar module-bar">
                      <div
                        class="progress-bar-fill"
                        :style="{ width: `${getModulePercent(module.id)}%` }"
                      />
                    </div>
                    <span class="module-percent tabular-nums">
                      {{ getModuleCompletedSections(module.id) }}/{{ module.sectionsCount }} ({{ getModulePercent(module.id) }}%)
                    </span>
                  </template>
                  <span class="module-cta">
                    <span>{{ getModuleStatus(module.id) === 'idle' ? 'Abrir' : 'Revisar' }}</span>
                    <AppIcon name="arrow-right" :size="15" />
                  </span>
                </div>
              </div>
            </div>
          </router-link>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.study-home {
  max-width: 820px;
  margin: 0 auto;
  padding: var(--spacing-md) 0 var(--spacing-2xl);
}

/* Cabeçalho */
.home-header {
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--spacing-xl);
}

.home-header h1 {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  letter-spacing: -0.025em;
  margin-bottom: var(--spacing-sm);
}

.home-lead {
  max-width: 60ch;
  font-size: var(--font-size-md);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.home-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-lg) var(--spacing-2xl);
}

.metric-item {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.1rem;
}

.metric-item dt {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.metric-item dd {
  font-family: var(--font-mono);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 1.2;
}

/* Painel de retomada */
.resume-panel {
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

.resume-panel.is-complete {
  border-color: var(--color-accent);
}

.resume-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs) var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}

.resume-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.resume-eyebrow.is-accent {
  color: var(--color-accent);
}

.resume-meta {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.resume-bar {
  height: 4px;
  margin-bottom: var(--spacing-md);
}

.resume-body {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-md) var(--spacing-xl);
}

.resume-copy {
  flex: 1;
  min-width: 240px;
}

.resume-module {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin-bottom: 0.2rem;
}

.resume-copy h2 {
  font-size: var(--font-size-xl);
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.resume-copy p:last-child {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.resume-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

/* Módulos */
.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.section-header h2 {
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.section-link {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.section-link:hover {
  color: var(--color-accent);
}

.modules-list {
  list-style: none;
  border-top: 1px solid var(--color-border);
}

.module-item {
  border-bottom: 1px solid var(--color-border);
}

.module-item-link {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: var(--spacing-md);
  padding: var(--spacing-lg) var(--spacing-sm);
  color: inherit;
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast);
}

.module-item-link:hover {
  background-color: var(--color-bg-secondary);
}

.module-item-link:active {
  background-color: var(--color-bg-tertiary);
}

.module-item-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.module-index {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  padding-top: 0.15rem;
}

.index-num {
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.module-icon {
  color: var(--color-text-secondary);
}

.module-item.status-in-progress .module-icon,
.module-item.status-completed .module-icon {
  color: var(--color-accent);
}

.module-main {
  min-width: 0;
}

.module-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-xs) var(--spacing-md);
  margin-bottom: 0.3rem;
}

.module-head h3 {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text-primary);
}

.module-state {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--font-size-xs);
  font-weight: 500;
  color: var(--color-text-muted);
}

.module-state.is-in-progress,
.module-state.is-completed {
  color: var(--color-accent);
}

.module-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 0.35rem;
}

.module-topics {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-md);
}

.module-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm) var(--spacing-md);
}

.module-counts {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.module-progress-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
}

.module-bar {
  width: 88px;
  height: 4px;
}

.module-percent {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.module-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-accent);
}

@media (max-width: 768px) {
  .study-home {
    padding-top: var(--spacing-xs);
  }

  .home-header h1 {
    font-size: var(--font-size-3xl);
  }

  .home-metrics {
    gap: var(--spacing-md) var(--spacing-xl);
  }

  .resume-panel {
    padding: var(--spacing-md);
  }

  .resume-actions {
    width: 100%;
  }

  .resume-actions .btn {
    flex: 1 1 auto;
  }

  .module-item-link {
    grid-template-columns: 1fr;
    gap: var(--spacing-xs);
    padding: var(--spacing-md) 0.25rem;
  }

  .module-index {
    flex-direction: row;
    align-items: center;
    gap: var(--spacing-sm);
  }
}
</style>
