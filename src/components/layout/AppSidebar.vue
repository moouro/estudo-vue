<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProgressStore } from '@/stores/progressStore'
import { MODULES_CONFIG } from '@/config'
import { modulesData } from '@/content'
import ThemeToggle from '@/components/common/ThemeToggle.vue'
import SettingsModal from '@/components/common/SettingsModal.vue'
import AppIcon, { type IconName } from '@/components/common/AppIcon.vue'

interface SearchItem {
  id: string
  type: 'module' | 'section'
  title: string
  subtitle: string
  to: string
  keywords: string
}

const props = withDefaults(
  defineProps<{
    isOpen?: boolean
  }>(),
  {
    isOpen: false,
  }
)

const emit = defineEmits<{
  (e: 'close'): void
}>()

const route = useRoute()
const router = useRouter()
const progressStore = useProgressStore()

const showSettings = ref(false)
const searchQuery = ref('')
const activeResultIndex = ref(0)
const searchInputRef = ref<HTMLInputElement | null>(null)

const currentModuleId = computed(() => route.params.moduleId as string)

const searchIndex = computed<SearchItem[]>(() => {
  const items: SearchItem[] = []

  Object.values(modulesData).forEach((mod) => {
    const config = MODULES_CONFIG.find((c) => c.id === mod.id)
    const topicsText = config?.topics.join(' ') || ''

    items.push({
      id: `mod-${mod.id}`,
      type: 'module',
      title: mod.title,
      subtitle: 'Módulo',
      to: `/modulo/${mod.id}`,
      keywords: `${mod.title} ${mod.description} ${topicsText}`.toLowerCase(),
    })

    mod.sections.forEach((section) => {
      items.push({
        id: `sec-${mod.id}-${section.id}`,
        type: 'section',
        title: section.title,
        subtitle: mod.title,
        to: `/modulo/${mod.id}/secao/${section.id}`,
        keywords: `${section.title} ${section.description} ${mod.title}`.toLowerCase(),
      })
    })
  })

  return items
})

const searchResults = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return []

  return searchIndex.value.filter(
    (item) => item.title.toLowerCase().includes(query) || item.keywords.includes(query)
  )
})

watch(searchQuery, () => {
  activeResultIndex.value = 0
})

watch(
  () => route.fullPath,
  () => {
    emit('close')
  }
)

const getModuleProgress = (moduleId: string) => {
  return progressStore.getModuleProgress(moduleId)?.progress || 0
}

const getModuleIcon = (icon: string): IconName => {
  if (icon === 'layers' || icon === 'compass') return icon
  return 'book'
}

const selectSearchResult = (item: SearchItem) => {
  searchQuery.value = ''
  activeResultIndex.value = 0
  router.push(item.to)
  emit('close')
}

const handleSearchKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    if (searchQuery.value) {
      searchQuery.value = ''
      activeResultIndex.value = 0
    } else {
      searchInputRef.value?.blur()
    }
    return
  }

  if (searchResults.value.length === 0) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeResultIndex.value = (activeResultIndex.value + 1) % searchResults.value.length
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeResultIndex.value =
      (activeResultIndex.value - 1 + searchResults.value.length) % searchResults.value.length
  } else if (event.key === 'Enter') {
    const selected = searchResults.value[activeResultIndex.value]
    if (selected) {
      event.preventDefault()
      selectSearchResult(selected)
    }
  }
}

const handleGlobalKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.isOpen) {
    emit('close')
    return
  }

  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const target = event.target as HTMLElement | null
    const tag = target?.tagName
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      target?.isContentEditable
    ) {
      return
    }
    event.preventDefault()
    searchInputRef.value?.focus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
})

const openSettings = () => {
  showSettings.value = true
}

const closeSettings = () => {
  showSettings.value = false
}
</script>

<template>
  <div
    v-if="isOpen"
    class="sidebar-backdrop"
    aria-hidden="true"
    @click="emit('close')"
  />

  <aside
    id="app-sidebar"
    class="sidebar"
    :class="{ 'is-open': isOpen }"
    aria-label="Navegação principal"
  >
    <!-- Marca -->
    <div class="sidebar-header">
      <router-link to="/" class="brand" @click="emit('close')">
        <span class="brand-mark" aria-hidden="true" />
        <span class="brand-text">Vue na Prática</span>
      </router-link>

      <button
        type="button"
        class="sidebar-close-btn"
        aria-label="Fechar navegação"
        @click="emit('close')"
      >
        <AppIcon name="x" :size="18" />
      </button>
    </div>

    <!-- Busca local -->
    <div class="sidebar-search">
      <label for="rail-search" class="sr-only">Buscar módulos e seções</label>
      <div class="search-input-wrap">
        <AppIcon name="search" :size="15" class="search-icon" />
        <input
          id="rail-search"
          ref="searchInputRef"
          v-model="searchQuery"
          type="search"
          class="search-input"
          placeholder="Buscar no curso..."
          aria-label="Buscar módulos e seções"
          autocomplete="off"
          @keydown="handleSearchKeydown"
        >
        <kbd v-if="!searchQuery" class="search-shortcut" aria-hidden="true">/</kbd>
      </div>

      <div
        v-if="searchQuery.trim()"
        class="search-results"
        role="listbox"
        aria-label="Resultados da busca"
      >
        <button
          v-for="(item, index) in searchResults"
          :key="item.id"
          type="button"
          class="search-result-item"
          :class="{ active: index === activeResultIndex }"
          role="option"
          :aria-selected="index === activeResultIndex"
          @mouseenter="activeResultIndex = index"
          @click="selectSearchResult(item)"
        >
          <span class="result-title">{{ item.title }}</span>
          <span class="result-meta">{{ item.subtitle }}</span>
        </button>

        <p v-if="searchResults.length === 0" class="search-empty">
          Nenhum resultado encontrado.
        </p>
      </div>
    </div>

    <!-- Navegação -->
    <nav class="sidebar-nav">
      <div class="nav-section">
        <router-link
          to="/"
          class="nav-item"
          :class="{ active: route.path === '/' }"
        >
          <AppIcon name="home" :size="16" />
          <span>Início</span>
        </router-link>

        <router-link
          to="/pratica"
          class="nav-item"
          :class="{ active: route.path === '/pratica' }"
        >
          <AppIcon name="code" :size="16" />
          <span>Prática</span>
        </router-link>

        <router-link
          to="/pre-requisitos"
          class="nav-item"
          :class="{ active: route.path === '/pre-requisitos' }"
        >
          <AppIcon name="book" :size="16" />
          <span>Pré-requisitos</span>
        </router-link>
      </div>

      <div class="nav-section">
        <h2 class="nav-section-title">Módulos</h2>

        <router-link
          v-for="module in MODULES_CONFIG"
          :key="module.id"
          :to="`/modulo/${module.id}`"
          class="module-link"
          :class="{ active: currentModuleId === module.id }"
        >
          <div class="module-row">
            <AppIcon :name="getModuleIcon(module.icon)" :size="16" />
            <span class="module-title">{{ module.title }}</span>
          </div>
          <div class="module-progress">
            <div class="progress-bar">
              <div
                class="progress-bar-fill"
                :style="{ width: `${getModuleProgress(module.id)}%` }"
              />
            </div>
            <span class="progress-text tabular-nums">{{ getModuleProgress(module.id) }}%</span>
          </div>
        </router-link>
      </div>
    </nav>

    <!-- Rodapé -->
    <div class="sidebar-footer">
      <div class="footer-actions">
        <ThemeToggle />
        <button
          type="button"
          class="settings-btn"
          aria-label="Abrir configurações"
          @click="openSettings"
        >
          <AppIcon name="settings" :size="16" />
          <span>Configurações</span>
        </button>
      </div>
    </div>
  </aside>

  <SettingsModal :is-open="showSettings" @close="closeSettings" />
</template>

<style scoped>
.sidebar-backdrop {
  display: none;
}

.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: var(--sidebar-width);
  height: 100vh;
  background-color: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  z-index: 100;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md) var(--spacing-md) var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: var(--color-text-primary);
}

.brand:hover {
  color: var(--color-text-primary);
}

.brand-mark {
  width: 8px;
  height: 8px;
  background-color: var(--color-accent);
  border-radius: 2px;
  flex-shrink: 0;
}

.brand-text {
  font-size: var(--font-size-md);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.sidebar-close-btn {
  display: none;
}

.sidebar-search {
  position: relative;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}

.search-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 0.65rem;
  color: var(--color-text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.45rem 2rem 0.45rem 2.15rem;
  font-family: inherit;
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast);
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-accent);
}

.search-shortcut {
  position: absolute;
  right: 0.5rem;
  padding: 0.05rem 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--color-text-muted);
  background-color: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  pointer-events: none;
}

.search-results {
  margin-top: var(--spacing-xs);
  max-height: 220px;
  overflow-y: auto;
  background-color: var(--color-bg-card);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
}

.search-result-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: var(--spacing-sm) var(--spacing-md);
  background: none;
  border: none;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  cursor: pointer;
  color: var(--color-text-primary);
}

.search-result-item:last-child {
  border-bottom: none;
}

.search-result-item:hover,
.search-result-item.active {
  background-color: var(--color-bg-tertiary);
}

.result-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.result-meta {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.search-empty {
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
}

.nav-section {
  margin-bottom: var(--spacing-lg);
}

.nav-section-title {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin-bottom: var(--spacing-xs);
  padding: 0 var(--spacing-sm);
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem var(--spacing-sm);
  margin-bottom: 2px;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.nav-item:hover {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.nav-item.active {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background-color: var(--color-accent);
  border-radius: 2px;
}

.module-link {
  position: relative;
  display: block;
  padding: 0.65rem var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  text-decoration: none;
  border: 1px solid transparent;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.module-link:hover {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.module-link.active {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-primary);
  border-color: var(--color-border);
}

.module-link.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background-color: var(--color-accent);
  border-radius: 2px;
}

.module-row {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.45rem;
}

.module-title {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

.module-progress {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.module-progress .progress-bar {
  flex: 1;
  height: 4px;
}

.progress-text {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  min-width: 2.25rem;
  text-align: right;
}

.sidebar-footer {
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-border);
}

.footer-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.settings-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  height: 38px;
  padding: 0 var(--spacing-sm);
  font-family: inherit;
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  background-color: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.settings-btn:hover {
  background-color: var(--color-bg-hover);
  border-color: var(--color-border-strong);
  color: var(--color-text-primary);
}

@media (max-width: 768px) {
  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.55);
    z-index: 95;
  }

  .sidebar {
    transform: translateX(-100%);
    transition: transform var(--transition-base);
    max-width: 85vw;
  }

  .sidebar.is-open {
    transform: translateX(0);
  }

  .sidebar-close-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-bg-tertiary);
    color: var(--color-text-primary);
    cursor: pointer;
  }
}
</style>
