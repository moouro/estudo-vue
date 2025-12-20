<script setup lang="ts">
/**
 * HomeView - Página inicial da plataforma
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Configuração centralizada: MODULES_CONFIG
 * 2. Composables: useNavigation para navegação
 * 3. Computed properties: Cálculo de estatísticas
 *
 * Esta página exibe:
 * - Hero section com introdução
 * - Dashboard de progresso interativo
 * - Cards de módulos com progresso
 * - Estatísticas gerais
 */
import { computed } from 'vue'
import { useProgressStore } from '@/stores/progressStore'
import { useNavigation } from '@/composables'
import { MODULES_CONFIG } from '@/config'
import ProgressDashboard from '@/components/common/ProgressDashboard.vue'

const progressStore = useProgressStore()
const { goToModule } = useNavigation()

/**
 * Estatísticas calculadas dinamicamente
 *
 * CONCEITO - Computed:
 * Valores calculados que atualizam automaticamente
 * quando suas dependências mudam
 */
const stats = computed(() => {
  const totalModules = MODULES_CONFIG.length
  const totalProjects = MODULES_CONFIG.reduce((sum, m) => sum + m.projectsCount, 0)

  return {
    modules: totalModules,
    projects: totalProjects,
    exercises: '∞', // Simboliza muitos exercícios
  }
})

/**
 * Inicia um módulo (navegação + inicialização do progresso)
 */
const startModule = (moduleId: string) => {
  progressStore.initializeModule(moduleId)
  goToModule(moduleId)
}

/**
 * Retorna o progresso de um módulo
 */
const getModuleProgress = (moduleId: string) => {
  return progressStore.getModuleProgress(moduleId)?.progress || 0
}

/**
 * Retorna tempo estimado para completar um módulo
 */
const getEstimatedTime = (moduleId: string) => {
  return progressStore.getModuleEstimatedTime(moduleId)
}
</script>

<template>
  <div class="home-view animate-fade-in">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          Aprenda <span class="highlight">Vue 3</span> do Zero
        </h1>
        <p class="hero-description">
          Uma jornada interativa do JavaScript básico até a construção de aplicações
          completas com Vue.js. Aprenda fazendo com projetos práticos em cada etapa.
        </p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-value">{{ stats.modules }}</span>
            <span class="stat-label">Módulos</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats.projects }}</span>
            <span class="stat-label">Projetos</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ stats.exercises }}</span>
            <span class="stat-label">Exercícios</span>
          </div>
        </div>
        <button class="btn btn-primary btn-lg" @click="startModule('javascript')">
          Começar Agora 🚀
        </button>
      </div>
      <div class="hero-visual">
        <div class="code-preview">
          <pre><code><span class="keyword">const</span> <span class="variable">app</span> = <span class="function">createApp</span>({
  <span class="function">setup</span>() {
    <span class="keyword">const</span> <span class="variable">message</span> = <span class="function">ref</span>(<span class="string">'Olá, Vue!'</span>)
    <span class="keyword">return</span> { message }
  }
})</code></pre>
        </div>
      </div>
    </section>

    <!-- Progress Dashboard -->
    <ProgressDashboard v-if="progressStore.overallProgress > 0" />

    <!-- Learning Path -->
    <section class="learning-path">
      <h2 class="section-title">
        Sua Jornada de Aprendizado
      </h2>
      <p class="section-description">
        Siga a ordem recomendada para uma experiência de aprendizado estruturada
      </p>

      <div class="timeline">
        <div class="timeline-line" />

        <!--
          Usa MODULES_CONFIG centralizado
          Elimina duplicação de dados entre componentes
        -->
        <div
          v-for="(module, index) in MODULES_CONFIG"
          :key="module.id"
          class="timeline-item"
          :class="[`module-${module.color}`]"
        >
          <div class="timeline-marker">
            <span class="marker-number">{{ index + 1 }}</span>
          </div>

          <div class="module-card card" @click="startModule(module.id)">
            <div class="card-header">
              <span class="module-icon">{{ module.icon }}</span>
              <div>
                <h3 class="card-title">
                  {{ module.title }}
                </h3>
                <p class="card-description">
                  {{ module.description }}
                </p>
              </div>
            </div>

            <div class="module-topics">
              <span
                v-for="topic in module.topics"
                :key="topic"
                class="topic-tag"
              >
                {{ topic }}
              </span>
            </div>

            <div class="module-footer">
              <div class="module-meta">
                <span class="meta-item">📚 {{ module.projectsCount }} projetos</span>
                <span class="meta-item">⏱️ {{ getEstimatedTime(module.id) }}</span>
              </div>
              <div v-if="getModuleProgress(module.id) > 0" class="module-progress-info">
                <div class="progress-bar">
                  <div
                    class="progress-bar-fill progress-bar-animated"
                    :style="{ width: `${getModuleProgress(module.id)}%` }"
                  />
                </div>
                <span class="progress-percent">{{ getModuleProgress(module.id) }}%</span>
              </div>
              <button v-else class="btn btn-secondary btn-sm">
                Iniciar →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <h2 class="section-title">
        Por que aprender aqui?
      </h2>

      <div class="features-grid">
        <div class="feature-card card">
          <span class="feature-icon">💻</span>
          <h3>Editor Interativo</h3>
          <p>Escreva e execute código diretamente no navegador</p>
        </div>

        <div class="feature-card card">
          <span class="feature-icon">🎯</span>
          <h3>Projetos Práticos</h3>
          <p>Aplique o conhecimento construindo aplicações reais</p>
        </div>

        <div class="feature-card card">
          <span class="feature-icon">📊</span>
          <h3>Feedback Instantâneo</h3>
          <p>Saiba imediatamente se sua solução está correta</p>
        </div>

        <div class="feature-card card">
          <span class="feature-icon">💾</span>
          <h3>Progresso Salvo</h3>
          <p>Continue de onde parou, seu avanço é salvo automaticamente</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1000px;
  margin: 0 auto;
}

/* Hero Section */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  margin-bottom: var(--spacing-2xl);
  padding: var(--spacing-2xl) 0;
}

.hero-title {
  font-size: var(--font-size-4xl);
  line-height: 1.2;
  margin-bottom: var(--spacing-lg);
}

.highlight {
  background: var(--gradient-vue);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
}

.hero-stats {
  display: flex;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-primary-light);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.code-preview {
  background-color: var(--color-bg-tertiary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-lg);
  width: 100%;
}

.code-preview pre {
  margin: 0;
  background: transparent;
}

.code-preview code {
  background: transparent;
  padding: 0;
  font-size: var(--font-size-sm);
  line-height: 1.8;
}

.keyword { color: #c792ea; }
.variable { color: #82aaff; }
.function { color: #82aaff; }
.string { color: #c3e88d; }

/* Learning Path */
.learning-path {
  margin-bottom: var(--spacing-2xl);
}

.section-title {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-sm);
  text-align: center;
}

.section-description {
  text-align: center;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
}

.timeline {
  position: relative;
  padding-left: 60px;
}

.timeline-line {
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(
    to bottom,
    var(--color-javascript),
    var(--color-typescript),
    var(--color-vue)
  );
}

.timeline-item {
  position: relative;
  margin-bottom: var(--spacing-lg);
}

.timeline-marker {
  position: absolute;
  left: -48px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-glow);
}

.marker-number {
  font-weight: 700;
  font-size: var(--font-size-sm);
}

.module-card {
  cursor: pointer;
}

.module-card .card-header {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.module-icon {
  font-size: 2rem;
}

.module-topics {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
}

.topic-tag {
  padding: var(--spacing-xs) var(--spacing-sm);
  background-color: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.module-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.module-meta {
  display: flex;
  gap: var(--spacing-md);
}

.meta-item {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.module-progress-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.module-progress-info .progress-bar {
  width: 100px;
  height: 6px;
}

.progress-percent {
  font-size: var(--font-size-sm);
  color: var(--color-primary-light);
  font-weight: 600;
}

/* Features */
.features {
  margin-bottom: var(--spacing-2xl);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
}

.feature-card {
  text-align: center;
}

.feature-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.feature-card h3 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-sm);
}

.feature-card p {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-stats {
    justify-content: center;
  }

  .hero-visual {
    display: none;
  }

  .timeline {
    padding-left: 40px;
  }

  .timeline-line {
    left: 10px;
  }

  .timeline-marker {
    left: -32px;
    width: 28px;
    height: 28px;
  }
}
</style>
