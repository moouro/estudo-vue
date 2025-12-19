<script setup lang="ts">
/**
 * Componente: Breadcrumb
 *
 * Navegação em migalhas de pão (breadcrumb) que mostra o caminho atual.
 *
 * CONCEITOS DEMONSTRADOS:
 * 1. Props com interface: Tipagem forte das propriedades
 * 2. Slots: Permite customização do conteúdo
 * 3. Acessibilidade: Usa <nav> e aria-label
 *
 * EXEMPLO DE USO:
 * ```vue
 * <Breadcrumb :items="[
 *   { label: 'Home', to: '/' },
 *   { label: 'JavaScript', to: '/modulo/javascript' },
 *   { label: 'Variáveis' }  // Último item (ativo)
 * ]" />
 * ```
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { MODULES_CONFIG } from '@/config'

/**
 * Interface para item do breadcrumb
 */
interface BreadcrumbItem {
  label: string
  to?: string
}

/**
 * Props do componente
 *
 * CONCEITO - withDefaults:
 * Permite definir valores padrão para props
 * de forma type-safe
 */
const props = withDefaults(
  defineProps<{
    /** Items customizados (opcional) */
    items?: BreadcrumbItem[]
    /** Mostrar ícone de home */
    showHomeIcon?: boolean
  }>(),
  {
    items: undefined,
    showHomeIcon: true,
  }
)

const route = useRoute()

/**
 * Gera breadcrumb automaticamente baseado na rota atual
 *
 * CONCEITO - Computed com lógica complexa:
 * Computeds podem conter lógica elaborada, não apenas
 * retornos simples
 */
const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  // Se items foram passados, usa eles
  if (props.items) return props.items

  // Gera automaticamente baseado na rota
  const items: BreadcrumbItem[] = [{ label: 'Início', to: '/' }]

  const moduleId = route.params.moduleId as string
  const sectionId = route.params.sectionId as string
  const projectId = route.params.projectId as string

  // Se está em um módulo
  if (moduleId) {
    const moduleConfig = MODULES_CONFIG.find((m) => m.id === moduleId)
    items.push({
      label: moduleConfig?.title || moduleId,
      to: sectionId || route.name === 'Quiz' || projectId ? `/modulo/${moduleId}` : undefined,
    })

    // Se está em uma seção
    if (sectionId) {
      items.push({
        label: 'Seção', // Poderia buscar o título da seção
      })
    }

    // Se está no quiz
    if (route.name === 'Quiz') {
      items.push({
        label: 'Quiz',
      })
    }

    // Se está em um projeto
    if (projectId) {
      items.push({
        label: 'Projeto',
      })
    }
  }

  return items
})
</script>

<template>
  <!--
    ACESSIBILIDADE:
    - <nav>: Indica região de navegação
    - aria-label: Descreve o propósito da navegação
    - aria-current: Indica a página atual
  -->
  <nav class="breadcrumb" aria-label="Navegação de caminho">
    <ol class="breadcrumb-list">
      <li
        v-for="(item, index) in breadcrumbItems"
        :key="index"
        class="breadcrumb-item"
      >
        <!-- Separador (exceto no primeiro item) -->
        <span v-if="index > 0" class="breadcrumb-separator" aria-hidden="true">
          /
        </span>

        <!-- Link ou texto -->
        <router-link
          v-if="item.to"
          :to="item.to"
          class="breadcrumb-link"
        >
          <!-- Ícone de home no primeiro item -->
          <span v-if="index === 0 && showHomeIcon" class="breadcrumb-icon">
            🏠
          </span>
          {{ item.label }}
        </router-link>

        <span
          v-else
          class="breadcrumb-current"
          aria-current="page"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  margin-bottom: var(--spacing-lg);
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: var(--font-size-sm);
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.breadcrumb-separator {
  color: var(--color-text-muted);
  margin: 0 var(--spacing-xs);
}

.breadcrumb-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.breadcrumb-link:hover {
  color: var(--color-primary-light);
  background-color: var(--color-bg-tertiary);
}

.breadcrumb-icon {
  font-size: 1rem;
}

.breadcrumb-current {
  color: var(--color-text-primary);
  font-weight: 500;
  padding: var(--spacing-xs) var(--spacing-sm);
}
</style>
