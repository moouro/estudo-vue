import type { Module } from '../../types'

export const vueEcosystemModule: Module = {
  id: 'vue-ecosystem',
  title: 'Ecossistema Vue',
  description: 'Explore as ferramentas que completam o Vue.js',
  icon: 'compass',
  sections: [
    {
      id: 'vue-router-basics',
      title: 'Vue Router - Básico',
      description: 'Navegação em SPAs',
      content: [
        {
          id: '1-intro',
          type: 'text',
          content: `<h2>Vue Router</h2><p>Gerencia navegação entre páginas sem recarregar:</p>`,
        },
        {
          id: '1-config',
          type: 'code',
          content: `// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('./views/Home.vue') },
  { path: '/sobre', component: () => import('./views/Sobre.vue') },
  { path: '/usuario/:id', component: () => import('./views/Usuario.vue') }
]

export default createRouter({
  history: createWebHistory(),
  routes
})`,
        },
        {
          id: '1-nav',
          type: 'example',
          content: `<!-- Navegação -->
<router-link to="/">Home</router-link>
<router-link to="/sobre">Sobre</router-link>

<!-- Área onde as páginas aparecem -->
<router-view />

<!-- Acessar parâmetros -->
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
console.log(route.params.id)
</script>`,
        },
      ],
      exercises: [
        {
          id: 'ex-eco-1',
          title: 'Criar Rota',
          description: 'Configure uma rota para /contato',
          initialCode: `// Adicione rota para /contato\nconst routes = []`,
          solution: `const routes = [\n  { path: '/contato', component: () => import('./Contato.vue') }\n]`,
          hints: ['Use lazy loading com import()'],
          validation: { type: 'output', expected: 'path' },
        },
        {
          id: 'ex-eco-2',
          title: 'Router Link',
          description: 'Crie um link para a página /sobre',
          initialCode: `<!-- Link para sobre -->\n`,
          solution: `<router-link to="/sobre">Sobre</router-link>`,
          hints: ['Use router-link com prop to'],
          validation: { type: 'output', expected: 'router-link' },
        },
        {
          id: 'ex-eco-3',
          title: 'Usar Parâmetros',
          description: 'Acesse o parâmetro id da rota',
          initialCode: `// Acesse route.params.id\n`,
          solution: `const route = useRoute()\nconst id = route.params.id`,
          hints: ['Use useRoute()'],
          validation: { type: 'output', expected: 'params' },
        },
      ],
      project: {
        id: 'spa-multipaginas',
        title: 'SPA Multi-páginas',
        description: 'Site com múltiplas páginas',
        objectives: ['Configurar 3+ rotas', 'Navegação com router-link', 'Rota dinâmica'],
        starterCode: `// SPA`,
        hints: ['useRoute para params'],
        solution: `const router = createRouter({})`,
      },
    },
    {
      id: 'vue-router-advanced',
      title: 'Vue Router - Rotas Dinâmicas',
      description: 'Parâmetros e rotas aninhadas',
      content: [
        {
          id: '2-dynamic',
          type: 'text',
          content: `<h2>Rotas Dinâmicas</h2><p>Rotas com parâmetros variáveis como /user/:id:</p>`,
        },
        {
          id: '2-params',
          type: 'code',
          content: `// Rota com parâmetros
const routes = [
  {
    path: '/user/:id',
    name: 'User',
    component: UserView,
    // Props automáticos
    props: true
  },
  {
    path: '/post/:id(\\\\d+)', // Regex: só números
    component: PostView
  }
]

// No componente
<script setup>
defineProps<{ id: string }>()
</script>`,
        },
        {
          id: '2-nested',
          type: 'example',
          content: `// Rotas aninhadas
const routes = [
  {
    path: '/usuario/:id',
    component: UsuarioLayout,
    children: [
      { path: '', component: UsuarioPerfil },
      { path: 'posts', component: UsuarioPosts },
      { path: 'configuracoes', component: UsuarioConfig }
    ]
  }
]

// UsuarioLayout.vue
<template>
  <div>
    <h1>Usuário {{ id }}</h1>
    <nav>
      <router-link to="">Perfil</router-link>
      <router-link to="posts">Posts</router-link>
    </nav>
    <router-view />
  </div>
</template>`,
        },
        {
          id: '2-lazy',
          type: 'text',
          content: `<h2>Lazy Loading</h2><p>Carregue componentes de rotas apenas quando necessário, reduzindo o bundle inicial:</p>`,
        },
        {
          id: '2-lazy-example',
          type: 'code',
          content: `// Lazy loading com import dinâmico
const routes = [
  {
    path: '/',
    // Carrega imediatamente
    component: Home
  },
  {
    path: '/dashboard',
    // Carrega só quando acessar a rota
    component: () => import('./views/Dashboard.vue')
  },
  {
    path: '/admin',
    // Nome do chunk para debug
    component: () => import(
      /* webpackChunkName: "admin" */
      './views/Admin.vue'
    )
  }
]

// Com Vite o chunk name é automático
// Build gera: Dashboard.hash.js só quando necessário`,
        },
        {
          id: '2-meta',
          type: 'text',
          content: `<h2>Route Meta</h2><p>Adicione metadados customizados às rotas:</p>`,
        },
        {
          id: '2-meta-example',
          type: 'code',
          content: `// Meta fields para controle de acesso e UI
const routes = [
  {
    path: '/dashboard',
    component: Dashboard,
    meta: {
      requiresAuth: true,
      title: 'Dashboard',
      icon: 'bar-chart'
    }
  },
  {
    path: '/admin',
    component: Admin,
    meta: {
      requiresAuth: true,
      role: 'admin',
      layout: 'admin'
    }
  }
]

// Acessar meta
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.meta.title) // 'Dashboard'
console.log(route.meta.requiresAuth) // true`,
        },
      ],
      exercises: [
        {
          id: 'ex-router-1',
          title: 'Rota com ID',
          description: 'Crie rota /produto/:id',
          initialCode: `const routes = []`,
          solution: `const routes = [{ path: '/produto/:id', component: ProdutoView }]`,
          hints: ['Use : para parâmetros'],
          validation: { type: 'output', expected: 'path' },
        },
        {
          id: 'ex-router-2',
          title: 'Rotas Aninhadas',
          description: 'Configure children em uma rota',
          initialCode: `// Rota com children`,
          solution: `{ path: '/dashboard', component: Dashboard, children: [{ path: 'stats', component: Stats }] }`,
          hints: ['Propriedade children é um array'],
          validation: { type: 'output', expected: 'children' },
        },
        {
          id: 'ex-router-3',
          title: 'Props Route',
          description: 'Habilite props: true em rota',
          initialCode: `// Rota com props`,
          solution: `{ path: '/user/:id', component: User, props: true }`,
          hints: ['props: true passa params como props'],
          validation: { type: 'output', expected: 'props' },
        },
        {
          id: 'ex-router-4',
          title: 'Lazy Loading',
          description: 'Converta importação para lazy loading',
          initialCode: `// import Home from './Home.vue'\nconst routes = [{ path: '/', component: Home }]`,
          solution: `const routes = [{ path: '/', component: () => import('./Home.vue') }]`,
          hints: ['Use arrow function com import()'],
          validation: { type: 'output', expected: 'import' },
        },
        {
          id: 'ex-router-5',
          title: 'Route Meta',
          description: 'Adicione meta.requiresAuth: true',
          initialCode: `const route = { path: '/dashboard', component: Dashboard }`,
          solution: `const route = { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } }`,
          hints: ['Propriedade meta é um objeto'],
          validation: { type: 'output', expected: 'meta' },
        },
      ],
      project: {
        id: 'blog-rotas',
        title: 'Blog com Rotas',
        description: 'Sistema de blog com rotas dinâmicas',
        objectives: ['Rota /post/:id', 'Lista de posts', 'Navegação entre posts'],
        starterCode: `// Blog Routes`,
        hints: ['Use useRoute() para acessar id'],
        solution: `// Implementação completa`,
      },
    },
    {
      id: 'vue-router-guards',
      title: 'Navigation Guards',
      description: 'Controle de acesso e navegação',
      content: [
        {
          id: '3-guards',
          type: 'text',
          content: `<h2>Navigation Guards</h2><p>Interceptam navegação para validar ou redirecionar:</p>`,
        },
        {
          id: '3-global',
          type: 'code',
          content: `// Global Guard
router.beforeEach((to, from, next) => {
  // Verifica autenticação
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login')
  } else {
    next()
  }
})

// Per-Route Guard
const routes = [
  {
    path: '/admin',
    component: Admin,
    beforeEnter: (to, from) => {
      if (!isAdmin()) {
        return '/forbidden'
      }
    }
  }
]`,
        },
        {
          id: '3-component',
          type: 'example',
          content: `// Component Guard
<script setup>
import { onBeforeRouteLeave } from 'vue-router'

const hasUnsavedChanges = ref(false)

onBeforeRouteLeave((to, from) => {
  if (hasUnsavedChanges.value) {
    const answer = window.confirm(
      'Você tem alterações não salvas. Deseja sair?'
    )
    if (!answer) return false
  }
})
</script>`,
        },
      ],
      exercises: [
        {
          id: 'ex-guard-1',
          title: 'beforeEach',
          description: 'Crie guard global que loga navegação',
          initialCode: `router.beforeEach((to, from, next) => {})`,
          solution: `router.beforeEach((to, from, next) => { console.log('Navegando para:', to.path); next() })`,
          hints: ['Use console.log e next()'],
          validation: { type: 'output', expected: 'next' },
        },
        {
          id: 'ex-guard-2',
          title: 'Proteger Rota',
          description: 'Adicione meta.requiresAuth e valide',
          initialCode: `// Rota protegida`,
          solution: `{ path: '/dashboard', meta: { requiresAuth: true }, component: Dashboard }`,
          hints: ['Use meta para metadados'],
          validation: { type: 'output', expected: 'meta' },
        },
        {
          id: 'ex-guard-3',
          title: 'Route Leave',
          description: 'Use onBeforeRouteLeave para confirmar saída',
          initialCode: `// Confirmar antes de sair`,
          solution: `onBeforeRouteLeave(() => { return window.confirm('Sair?') })`,
          hints: ['Retorne false para cancelar'],
          validation: { type: 'output', expected: 'onBeforeRouteLeave' },
        },
      ],
      project: {
        id: 'auth-system',
        title: 'Sistema de Autenticação',
        description: 'App com login e rotas protegidas',
        objectives: ['Login page', 'Protected routes', 'Redirect após login'],
        starterCode: `// Auth System`,
        hints: ['Use beforeEach para verificar auth'],
        solution: `// Sistema completo`,
      },
    },
    {
      id: 'vue-router-lazy',
      title: 'Lazy Loading de Rotas',
      description: 'Otimização de carregamento',
      content: [
        {
          id: '4-lazy',
          type: 'text',
          content: `<h2>Lazy Loading</h2><p>Carregue componentes sob demanda para melhor performance:</p>`,
        },
        {
          id: '4-syntax',
          type: 'code',
          content: `// Lazy Loading com import()
const routes = [
  {
    path: '/dashboard',
    // Carrega apenas quando acessar /dashboard
    component: () => import('./views/Dashboard.vue')
  },
  {
    path: '/admin',
    // Chunk nomeado para debugging
    component: () => import(
      /* webpackChunkName: "admin" */
      './views/Admin.vue'
    )
  }
]`,
        },
        {
          id: '4-prefetch',
          type: 'example',
          content: `// Prefetch para rotas importantes
const routes = [
  {
    path: '/',
    component: Home,
    meta: {
      // Pré-carrega quando idle
      prefetch: true
    }
  }
]

// Magic Comments do Vite
component: () => import(
  /* @vite-ignore */
  './views/Dynamic.vue'
)`,
        },
      ],
      exercises: [
        {
          id: 'ex-lazy-1',
          title: 'Import Dinâmico',
          description: 'Converta para lazy loading',
          initialCode: `import About from './About.vue'\n{ path: '/about', component: About }`,
          solution: `{ path: '/about', component: () => import('./About.vue') }`,
          hints: ['Use arrow function com import()'],
          validation: { type: 'output', expected: 'import' },
        },
        {
          id: 'ex-lazy-2',
          title: 'Chunk Name',
          description: 'Adicione webpackChunkName',
          initialCode: `component: () => import('./Admin.vue')`,
          solution: `component: () => import(/* webpackChunkName: "admin" */ './Admin.vue')`,
          hints: ['Use comentário mágico'],
          validation: { type: 'output', expected: 'webpackChunkName' },
        },
        {
          id: 'ex-lazy-3',
          title: 'Lazy + Guard',
          description: 'Combine lazy loading com beforeEnter',
          initialCode: `// Rota lazy e protegida`,
          solution: `{ path: '/secret', component: () => import('./Secret.vue'), beforeEnter: checkAuth }`,
          hints: ['Lazy loading não impede guards'],
          validation: { type: 'output', expected: 'beforeEnter' },
        },
      ],
      project: {
        id: 'optimized-app',
        title: 'App Otimizado',
        description: 'SPA com rotas otimizadas',
        objectives: ['Todas rotas lazy', 'Chunks nomeados', 'Loading states'],
        starterCode: `// Optimized Routes`,
        hints: ['Use Suspense para loading'],
        solution: `// App otimizado`,
      },
    },
    {
      id: 'pinia-basics',
      title: 'Pinia - Básico',
      description: 'Gerenciamento de estado para Vue',
      content: [
        {
          id: '5-intro',
          type: 'text',
          content: `<h2>Pinia</h2><p>Store centralizada para estado compartilhado:</p>`,
        },
        {
          id: '5-store',
          type: 'code',
          content: `// stores/contador.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useContadorStore = defineStore('contador', () => {
  // State
  const count = ref(0)

  // Getters
  const dobro = computed(() => count.value * 2)

  // Actions
  function incrementar() {
    count.value++
  }

  return { count, dobro, incrementar }
})`,
        },
        {
          id: '5-uso',
          type: 'example',
          content: `// Usando no componente
<script setup>
import { useContadorStore } from '@/stores/contador'

const store = useContadorStore()
</script>

<template>
  <p>Count: {{ store.count }}</p>
  <p>Dobro: {{ store.dobro }}</p>
  <button @click="store.incrementar">+1</button>
</template>`,
        },
      ],
      exercises: [
        {
          id: 'ex-pinia-1',
          title: 'Criar Store',
          description: 'Crie store de tarefas com array',
          initialCode: `export const useTarefasStore = defineStore('tarefas', () => {})`,
          solution: `export const useTarefasStore = defineStore('tarefas', () => { const tarefas = ref([]); return { tarefas } })`,
          hints: ['Use ref([]) para array reativo'],
          validation: { type: 'output', expected: 'ref' },
        },
        {
          id: 'ex-pinia-2',
          title: 'Getter',
          description: 'Crie computed para tarefas completas',
          initialCode: `// Getter para filtrar completas`,
          solution: `const completas = computed(() => tarefas.value.filter(t => t.done))`,
          hints: ['computed retorna valor calculado'],
          validation: { type: 'output', expected: 'computed' },
        },
        {
          id: 'ex-pinia-3',
          title: 'Action',
          description: 'Função para adicionar tarefa',
          initialCode: `function adicionarTarefa(texto) {}`,
          solution: `function adicionarTarefa(texto) { tarefas.value.push({ id: Date.now(), texto, done: false }) }`,
          hints: ['Push no array'],
          validation: { type: 'output', expected: 'push' },
        },
      ],
      project: {
        id: 'todo-pinia',
        title: 'Todo App com Pinia',
        description: 'Lista de tarefas com store',
        objectives: ['Store de tarefas', 'Adicionar/remover', 'Toggle done'],
        starterCode: `// Todo Store`,
        hints: ['Um array de objetos'],
        solution: `// Store completa`,
      },
    },
    {
      id: 'pinia-advanced',
      title: 'Pinia - Actions Assíncronas',
      description: 'Gerenciamento de API e async/await',
      content: [
        {
          id: '6-async',
          type: 'text',
          content: `<h2>Actions Assíncronas</h2><p>Buscar dados de APIs com Pinia:</p>`,
        },
        {
          id: '6-fetch',
          type: 'code',
          content: `// stores/users.ts
export const useUsersStore = defineStore('users', () => {
  const users = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchUsers() {
    loading.value = true
    error.value = null

    try {
      const response = await fetch('/api/users')
      users.value = await response.json()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  return { users, loading, error, fetchUsers }
})`,
        },
        {
          id: '6-usage',
          type: 'example',
          content: `// No componente
<script setup>
import { onMounted } from 'vue'
import { useUsersStore } from '@/stores/users'

const usersStore = useUsersStore()

onMounted(() => {
  usersStore.fetchUsers()
})
</script>

<template>
  <div v-if="usersStore.loading">Carregando...</div>
  <div v-else-if="usersStore.error">Erro: {{ usersStore.error }}</div>
  <ul v-else>
    <li v-for="user in usersStore.users" :key="user.id">
      {{ user.name }}
    </li>
  </ul>
</template>`,
        },
      ],
      exercises: [
        {
          id: 'ex-async-1',
          title: 'Action Assíncrona',
          description: 'Crie action async para buscar posts',
          initialCode: `async function fetchPosts() {}`,
          solution: `async function fetchPosts() { const res = await fetch('/api/posts'); posts.value = await res.json() }`,
          hints: ['Use async/await'],
          validation: { type: 'output', expected: 'await' },
        },
        {
          id: 'ex-async-2',
          title: 'Loading State',
          description: 'Adicione loading antes e depois',
          initialCode: `async function fetch() { /* fetch */ }`,
          solution: `async function fetch() { loading.value = true; await getData(); loading.value = false }`,
          hints: ['Set true antes, false depois'],
          validation: { type: 'output', expected: 'loading' },
        },
        {
          id: 'ex-async-3',
          title: 'Error Handling',
          description: 'Use try/catch para erros',
          initialCode: `async function load() {}`,
          solution: `async function load() { try { await fetch() } catch (e) { error.value = e.message } }`,
          hints: ['catch captura erros'],
          validation: { type: 'output', expected: 'catch' },
        },
      ],
      project: {
        id: 'api-dashboard',
        title: 'Dashboard com API',
        description: 'App que consome API REST',
        objectives: ['Fetch de dados', 'Loading states', 'Error handling'],
        starterCode: `// API Store`,
        hints: ['JSONPlaceholder para testar'],
        solution: `// Dashboard completo`,
      },
    },
    {
      id: 'pinia-getters-composition',
      title: 'Pinia - Getters e Composição',
      description: 'Getters complexos e composing stores',
      content: [
        {
          id: '7-getters',
          type: 'text',
          content: `<h2>Getters Avançados</h2><p>Computed properties com lógica complexa:</p>`,
        },
        {
          id: '7-complex',
          type: 'code',
          content: `export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const filters = ref({ category: '', minPrice: 0 })

  // Getter com múltiplos filtros
  const filteredProducts = computed(() => {
    return products.value.filter(p => {
      const matchCategory = !filters.value.category ||
        p.category === filters.value.category
      const matchPrice = p.price >= filters.value.minPrice
      return matchCategory && matchPrice
    })
  })

  // Getter que depende de outro
  const cheapProducts = computed(() => {
    return filteredProducts.value.filter(p => p.price < 50)
  })

  return { products, filters, filteredProducts, cheapProducts }
})`,
        },
        {
          id: '7-composing',
          type: 'example',
          content: `// Composing Stores: usar uma store dentro de outra
export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  // Usa ProductsStore
  const productsStore = useProductsStore()

  const cartTotal = computed(() => {
    return items.value.reduce((sum, item) => {
      const product = productsStore.products.find(p => p.id === item.id)
      return sum + (product?.price || 0) * item.quantity
    }, 0)
  })

  return { items, cartTotal }
})`,
        },
      ],
      exercises: [
        {
          id: 'ex-getter-1',
          title: 'Filter Getter',
          description: 'Computed que filtra por status',
          initialCode: `const filtered = computed(() => {})`,
          solution: `const filtered = computed(() => items.value.filter(i => i.status === 'active'))`,
          hints: ['Use filter()'],
          validation: { type: 'output', expected: 'filter' },
        },
        {
          id: 'ex-getter-2',
          title: 'Computed Chain',
          description: 'Getter que usa outro getter',
          initialCode: `const sorted = computed(() => {})`,
          solution: `const sorted = computed(() => [...filtered.value].sort((a, b) => a.date - b.date))`,
          hints: ['Acesse .value de outro computed'],
          validation: { type: 'output', expected: 'value' },
        },
        {
          id: 'ex-getter-3',
          title: 'Compose Stores',
          description: 'Use outra store dentro',
          initialCode: `const otherStore = use...Store()`,
          solution: `const userStore = useUserStore(); const userName = computed(() => userStore.currentUser.name)`,
          hints: ['Chame a store no setup'],
          validation: { type: 'output', expected: 'use' },
        },
      ],
      project: {
        id: 'ecommerce-stores',
        title: 'E-commerce Multi-Store',
        description: 'Loja com múltiplas stores',
        objectives: ['ProductsStore', 'CartStore', 'UserStore', 'Stores compostas'],
        starterCode: `// Multi-Store App`,
        hints: ['Separe responsabilidades'],
        solution: `// Sistema completo`,
      },
    },
    {
      id: 'composables-custom',
      title: 'Composables Customizados',
      description: 'useLocalStorage, useFetch, useDebounce',
      content: [
        {
          id: '8-intro',
          type: 'text',
          content: `<h2>Composables</h2><p>Funções reutilizáveis com lógica reativa:</p>`,
        },
        {
          id: '8-localstorage',
          type: 'code',
          content: `// composables/useLocalStorage.ts
import { ref, watch } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const data = ref<T>(defaultValue)

  // Carrega do localStorage
  const stored = localStorage.getItem(key)
  if (stored) {
    try {
      data.value = JSON.parse(stored)
    } catch (e) {
      console.error('Erro ao parsear localStorage:', e)
    }
  }

  // Salva automaticamente quando mudar
  watch(data, (newValue) => {
    localStorage.setItem(key, JSON.stringify(newValue))
  }, { deep: true })

  return data
}

// Uso
const preferences = useLocalStorage('prefs', { theme: 'dark' })`,
        },
        {
          id: '8-fetch',
          type: 'code',
          content: `// composables/useFetch.ts
export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const loading = ref(false)

  async function execute() {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(url)
      data.value = await response.json()
    } catch (e) {
      error.value = e as Error
    } finally {
      loading.value = false
    }
  }

  return { data, error, loading, execute }
}`,
        },
        {
          id: '8-debounce',
          type: 'example',
          content: `// composables/useDebounce.ts
import { ref, watch } from 'vue'

export function useDebounce<T>(value: Ref<T>, delay = 300) {
  const debouncedValue = ref(value.value) as Ref<T>
  let timeout: ReturnType<typeof setTimeout>

  watch(value, (newValue) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)
  })

  return debouncedValue
}

// Uso em busca
const searchTerm = ref('')
const debouncedSearch = useDebounce(searchTerm, 500)

watch(debouncedSearch, (term) => {
  // Busca na API apenas após 500ms sem digitar
  searchAPI(term)
})`,
        },
      ],
      exercises: [
        {
          id: 'ex-comp-1',
          title: 'useLocalStorage',
          description: 'Implemente useLocalStorage básico',
          initialCode: `export function useLocalStorage(key, initial) {}`,
          solution: `export function useLocalStorage(key, initial) { const data = ref(initial); watch(data, v => localStorage.setItem(key, JSON.stringify(v))); return data }`,
          hints: ['ref + watch + localStorage'],
          validation: { type: 'output', expected: 'watch' },
        },
        {
          id: 'ex-comp-2',
          title: 'useFetch',
          description: 'Crie composable de fetch',
          initialCode: `export function useFetch(url) {}`,
          solution: `export function useFetch(url) { const data = ref(null); const load = async () => { data.value = await fetch(url).then(r => r.json()) }; return { data, load } }`,
          hints: ['Retorne data e função load'],
          validation: { type: 'output', expected: 'async' },
        },
        {
          id: 'ex-comp-3',
          title: 'useDebounce',
          description: 'Implemente debounce simples',
          initialCode: `export function useDebounce(value, delay) {}`,
          solution: `export function useDebounce(value, delay) { const debounced = ref(value.value); watch(value, v => setTimeout(() => debounced.value = v, delay)); return debounced }`,
          hints: ['setTimeout dentro de watch'],
          validation: { type: 'output', expected: 'setTimeout' },
        },
      ],
      project: {
        id: 'search-app',
        title: 'App de Busca',
        description: 'Busca com debounce e localStorage',
        objectives: [
          'useDebounce para busca',
          'useLocalStorage para histórico',
          'useFetch para API',
        ],
        starterCode: `// Search App`,
        hints: ['Combine os 3 composables'],
        solution: `// App completo`,
      },
    },
    {
      id: 'testes-vitest',
      title: 'Testes com Vitest e Vue Test Utils',
      description:
        'Montagem de componentes, eventos, asserções de comportamento e critérios do que testar',
      content: [
        {
          id: 'test-intro',
          type: 'text',
          content: `<h2>Testar o contrato público do componente</h2>
<p>Com Vitest e <code>@vue/test-utils</code>, você monta o componente em um DOM leve (happy-dom ou jsdom), interage como um usuário e verifica o resultado visível ou os eventos emitidos.</p>`,
        },
        {
          id: 'test-mount-code',
          type: 'code',
          language: 'ts',
          content: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BotaoContador from './BotaoContador.vue'

describe('BotaoContador', () => {
  it('renderiza prop inicial e emite evento ao clicar', async () => {
    const wrapper = mount(BotaoContador, {
      props: { inicial: 2 },
    })

    expect(wrapper.text()).toContain('2')

    await wrapper.get('button').trigger('click')

    expect(wrapper.text()).toContain('3')
    expect(wrapper.emitted('update')).toEqual([[3]])
  })
})`,
        },
        {
          id: 'test-form-example',
          type: 'example',
          language: 'ts',
          content: `it('mostra erro e liga aria-describedby quando email é inválido', async () => {
  const wrapper = mount(FormularioCadastro)

  await wrapper.get('#email').setValue('invalido')
  await wrapper.get('form').trigger('submit')

  const campo = wrapper.get('#email')
  expect(campo.attributes('aria-invalid')).toBe('true')
  expect(campo.attributes('aria-describedby')).toBe('email-erro')
  expect(wrapper.get('#email-erro').text()).toContain('e-mail válido')
})`,
        },
        {
          id: 'test-scope',
          type: 'text',
          content: `<h2>O que testar e o que não testar</h2>
<ul>
  <li>Teste: renderização condicional, validação, atributos de acessibilidade, payloads de <code>emit</code> e integração com stores.</li>
  <li>Não teste: nomes de variáveis internas, valores de <code>ref</code> privados, ordem de hooks ou classes utilitárias cosméticas.</li>
  <li>Prefira <code>get()</code> quando o elemento precisa existir e <code>find()</code> quando você quer checar ausência (<code>expect(wrapper.find('#erro').exists()).toBe(false)</code>).</li>
</ul>`,
        },
        {
          id: 'test-warning',
          type: 'warning',
          content: `<strong>Esquecer await em trigger/setValue:</strong> atualizações de DOM no Vue são assíncronas. Sempre use <code>await wrapper.get(...).trigger(...)</code> ou <code>await setValue(...)</code> antes de fazer asserções no template.`,
        },
        {
          id: 'test-tip',
          type: 'tip',
          content: `<strong>Slots no mount:</strong> passe conteúdo de slot em <code>mount(Card, { slots: { header: '&lt;h2&gt;Título&lt;/h2&gt;' } })</code> para testar composição sem criar um componente wrapper só para o teste.`,
        },
      ],
      exercises: [
        {
          id: 'ex-test-1',
          title: 'Asserção de validador',
          description:
            'Escreva testarValidador(fn) que executa fn com entrada inválida (deve retornar > 0) e válida (deve retornar 0), retornando true se ambas passarem.',
          initialCode: `function testarValidador(fn) {
  // Retorne true se fn({ nome: '', email: 'x' }) > 0 e fn({ nome: 'Ana', email: 'a@b.com' }) === 0
}

const ok = testarValidador((d) => (!d.nome ? 1 : 0) + (!d.email.includes('@') ? 1 : 0))
console.log('passou:', ok)`,
          solution: `function testarValidador(fn) {
  const invalido = fn({ nome: '', email: 'x' })
  const valido = fn({ nome: 'Ana', email: 'a@b.com' })
  return invalido > 0 && valido === 0
}

const ok = testarValidador((d) => (!d.nome ? 1 : 0) + (!d.email.includes('@') ? 1 : 0))
console.log('passou:', ok)`,
          hints: [
            'Guarde o retorno das duas chamadas em constantes.',
            'Retorne invalido > 0 && valido === 0.',
          ],
          validation: {
            type: 'output',
            expected: 'passou: true',
          },
        },
        {
          id: 'ex-test-2',
          title: 'Simulador de emitted()',
          description:
            'Implemente criarSpyEmit() retornando { emit(nome, payload), emitted(nome) } no mesmo formato de arrays de argumentos do Vue Test Utils.',
          initialCode: `function criarSpyEmit() {
  const eventos = {}
  return {
    emit(nome, payload) {
      // Adicione [payload] em eventos[nome]
    },
    emitted(nome) {
      // Retorne eventos[nome]
    },
  }
}

const spy = criarSpyEmit()
spy.emit('submit', { ok: true })
console.log(JSON.stringify(spy.emitted('submit')))`,
          solution: `function criarSpyEmit() {
  const eventos = {}
  return {
    emit(nome, payload) {
      if (!eventos[nome]) eventos[nome] = []
      eventos[nome].push([payload])
    },
    emitted(nome) {
      return eventos[nome]
    },
  }
}

const spy = criarSpyEmit()
spy.emit('submit', { ok: true })
console.log(JSON.stringify(spy.emitted('submit')))`,
          hints: [
            'Inicialize eventos[nome] como [] na primeira emissão.',
            'Guarde cada emissão como [payload] dentro do array.',
          ],
          validation: {
            type: 'output',
            expected: '[[{"ok":true}]]',
          },
        },
        {
          id: 'ex-test-3',
          title: 'Filtrar asserções de comportamento',
          description:
            'Complete contarComportamento(casos) contando apenas os casos com tipo === "comportamento".',
          initialCode: `function contarComportamento(casos) {
  // Retorne a quantidade de casos de comportamento
}

const total = contarComportamento([
  { nome: 'exibe erro de email', tipo: 'comportamento' },
  { nome: 'ref interno chama emailRef', tipo: 'interno' },
  { nome: 'emite submit válido', tipo: 'comportamento' },
])
console.log('total:', total)`,
          solution: `function contarComportamento(casos) {
  return casos.filter((c) => c.tipo === 'comportamento').length
}

const total = contarComportamento([
  { nome: 'exibe erro de email', tipo: 'comportamento' },
  { nome: 'ref interno chama emailRef', tipo: 'interno' },
  { nome: 'emite submit válido', tipo: 'comportamento' },
])
console.log('total:', total)`,
          hints: ['Use filter() e leia .length.'],
          validation: {
            type: 'output',
            expected: 'total: 2',
          },
        },
      ],
      project: {
        id: 'testes-formulario-cadastro',
        title: 'Testes do Formulário de Cadastro',
        description:
          'Suíte com Vitest e Vue Test Utils cobrindo o formulário da seção Formulários com v-model',
        objectives: [
          'Validar erros por campo e atributos aria-invalid e aria-describedby em envio inválido',
          'Confirmar ausência de mensagens de erro quando o formulário é válido',
          'Testar preenchimento com setValue, submit com trigger e exibição do resumo',
          'Garantir que o botão Editar reabre o formulário mantendo os dados preenchidos',
        ],
        starterCode: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CadastroForm from './CadastroForm.vue'

describe('CadastroForm', () => {
  it('exibe erros e aria-describedby ao enviar vazio', async () => {
    const wrapper = mount(CadastroForm)
    await wrapper.get('form').trigger('submit')
    // Adicione as asserções
  })
})`,
        hints: [
          'Use wrapper.get("#nome").attributes("aria-describedby") para conferir o vínculo com o erro.',
          'Em checkboxes, use await wrapper.get("input[type=checkbox]").setValue(true).',
        ],
        solution: `import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CadastroForm from './CadastroForm.vue'

describe('CadastroForm', () => {
  it('exibe erros e aria-describedby ao enviar vazio', async () => {
    const wrapper = mount(CadastroForm)
    await wrapper.get('form').trigger('submit')

    expect(wrapper.get('#nome').attributes('aria-invalid')).toBe('true')
    expect(wrapper.get('#nome').attributes('aria-describedby')).toBe('nome-erro')
    expect(wrapper.get('#email').attributes('aria-describedby')).toBe('email-erro')
    expect(wrapper.get('#idade').attributes('aria-describedby')).toBe('idade-erro')
  })

  it('exibe resumo quando os dados são válidos e permite editar', async () => {
    const wrapper = mount(CadastroForm)

    await wrapper.get('#nome').setValue('Ana Silva')
    await wrapper.get('#email').setValue('ana@exemplo.com')
    await wrapper.get('#idade').setValue('29')
    await wrapper.get('#plano').setValue('pro')
    await wrapper.get('input[type="checkbox"]').setValue(true)
    await wrapper.get('form').trigger('submit')

    expect(wrapper.text()).toContain('Resumo do cadastro')
    expect(wrapper.text()).toContain('Ana Silva')
    expect(wrapper.find('form').exists()).toBe(false)

    await wrapper.get('button').trigger('click')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})`,
      },
    },
    {
      id: 'vueuse-na-pratica',
      title: 'VueUse na prática',
      description:
        'Utilitários reativos prontos para persistência, debounce, eventos, media queries e clipboard',
      content: [
        {
          id: 'vueuse-intro',
          type: 'text',
          content: `<h2>Problemas reais com @vueuse/core</h2>
<p>O VueUse reúne composables testados para APIs do navegador que costumam gerar código repetitivo de cleanup e compatibilidade. Cinco cobrem boa parte do dia a dia.</p>`,
        },
        {
          id: 'vueuse-storage-debounce',
          type: 'code',
          language: 'ts',
          content: `import { ref } from 'vue'
import { useDebounceFn, useLocalStorage } from '@vueuse/core'

// 1. Preferência persistida automaticamente no localStorage
const filtroCategoria = useLocalStorage<'todas' | 'router' | 'pinia'>(
  'estudo-filtro-categoria',
  'todas'
)

// 2. Evita disparar busca a cada tecla digitada
const resultados = ref<string[]>([])
const buscar = useDebounceFn(async (termo: string) => {
  if (!termo.trim()) {
    resultados.value = []
    return
  }
  const resp = await fetch(\`/api/busca?q=\${encodeURIComponent(termo)}\`)
  resultados.value = await resp.json()
}, 300)`,
        },
        {
          id: 'vueuse-browser-apis',
          type: 'code',
          language: 'ts',
          content: `import { useClipboard, useEventListener, useMediaQuery } from '@vueuse/core'

// 3. Listener com remoção automática no onUnmounted
useEventListener(window, 'keydown', (event) => {
  if (event.key === 'Escape') {
    fecharModal()
  }
})

// 4. Breakpoint e preferência de movimento reativos
const isMobile = useMediaQuery('(max-width: 768px)')
const reduzMovimento = useMediaQuery('(prefers-reduced-motion: reduce)')

// 5. Clipboard com estado copied temporário e checagem de suporte
const { copy, copied, isSupported } = useClipboard({ copiedDuring: 2000 })`,
        },
        {
          id: 'vueuse-when-custom',
          type: 'text',
          content: `<h2>Quando escrever o próprio composable</h2>
<ul>
  <li>Use VueUse para APIs do browser com cleanup, SSR ou edge cases (<code>useEventListener</code>, <code>useMediaQuery</code>, <code>useClipboard</code>, <code>useLocalStorage</code>).</li>
  <li>Escreva composable próprio quando a lógica for regra de domínio do seu app (ex.: progresso do aluno, cálculo de carrinho) ou quando não vale puxar dependência externa para 5 linhas puras.</li>
</ul>`,
        },
        {
          id: 'vueuse-tip',
          type: 'tip',
          content: `<strong>Tipagem no useLocalStorage:</strong> quando o valor padrão é objeto ou union literal, passe o tipo genérico explícito (ex.: <code>useLocalStorage&lt;'claro' | 'escuro'&gt;('tema', 'escuro')</code>) para evitar inferência ampla demais.`,
        },
        {
          id: 'vueuse-warning',
          type: 'warning',
          content: `<strong>Clipboard fora de HTTPS:</strong> <code>navigator.clipboard</code> pode estar indisponível em contextos inseguros ou navegadores antigos. Verifique <code>isSupported.value</code> antes de prometer feedback de cópia.`,
        },
      ],
      exercises: [
        {
          id: 'ex-vueuse-1',
          title: 'Persistência segura com fallback',
          description:
            'Escreva lerPreferencia(json, padrao) que faz JSON.parse com try/catch e retorna padrao se json for null, vazio ou inválido.',
          initialCode: `function lerPreferencia(json, padrao) {
  // Faça o parse seguro e retorne padrao em caso de erro
}

console.log(lerPreferencia('{"ordem":"asc"}', { ordem: 'desc' }))`,
          solution: `function lerPreferencia(json, padrao) {
  if (!json) return padrao
  try {
    return JSON.parse(json)
  } catch {
    return padrao
  }
}

console.log(lerPreferencia('{"ordem":"asc"}', { ordem: 'desc' }))`,
          hints: [
            'Se !json, devolva padrao antes de chamar JSON.parse.',
            'Envolva JSON.parse(json) em try/catch.',
          ],
          validation: {
            type: 'output',
            expected: '"ordem": "asc"',
          },
        },
        {
          id: 'ex-vueuse-2',
          title: 'Debounce manual simplificado',
          description:
            'Implemente criarFiltroDebounce(fn) que ignora chamadas repetidas com o mesmo termo e só executa quando o termo mudar.',
          initialCode: `function criarFiltroDebounce(fn) {
  let ultimo = null
  return function (termo) {
    // Só chame fn(termo) se termo !== ultimo
  }
}

let chamadas = 0
const run = criarFiltroDebounce(() => { chamadas++ })
run('vue')
run('vue')
run('pinia')
console.log('chamadas:', chamadas)`,
          solution: `function criarFiltroDebounce(fn) {
  let ultimo = null
  return function (termo) {
    if (termo === ultimo) return
    ultimo = termo
    fn(termo)
  }
}

let chamadas = 0
const run = criarFiltroDebounce(() => { chamadas++ })
run('vue')
run('vue')
run('pinia')
console.log('chamadas:', chamadas)`,
          hints: [
            'Compare termo === ultimo e retorne cedo.',
            'Atualize ultimo = termo antes de chamar fn(termo).',
          ],
          validation: {
            type: 'output',
            expected: 'chamadas: 2',
          },
        },
        {
          id: 'ex-vueuse-3',
          title: 'Filtro combinado com preferência',
          description:
            'Complete filtrarItens(itens, termo, categoria) filtrando pelo texto (case-insensitive) e pela categoria (quando diferente de "todas").',
          initialCode: `function filtrarItens(itens, termo, categoria) {
  // Retorne a lista filtrada
}

const lista = [
  { nome: 'Vue Router', categoria: 'rotas' },
  { nome: 'Pinia Store', categoria: 'estado' },
]
console.log(filtrarItens(lista, 'pinia', 'estado').map((i) => i.nome).join(','))`,
          solution: `function filtrarItens(itens, termo, categoria) {
  const busca = termo.trim().toLowerCase()
  return itens.filter((item) => {
    const bateTexto = !busca || item.nome.toLowerCase().includes(busca)
    const bateCategoria = categoria === 'todas' || item.categoria === categoria
    return bateTexto && bateCategoria
  })
}

const lista = [
  { nome: 'Vue Router', categoria: 'rotas' },
  { nome: 'Pinia Store', categoria: 'estado' },
]
console.log(filtrarItens(lista, 'pinia', 'estado').map((i) => i.nome).join(','))`,
          hints: [
            'Normalize termo com trim().toLowerCase().',
            'Combine bateTexto && bateCategoria dentro de filter().',
          ],
          validation: {
            type: 'output',
            expected: 'Pinia Store',
          },
        },
      ],
      project: {
        id: 'busca-debounce-preferencia',
        title: 'Busca com Debounce e Preferência Salva',
        description:
          'Tela de busca combinando useDebounceFn, useLocalStorage, useEventListener e useClipboard',
        objectives: [
          'Persistir categoria e ordenação com useLocalStorage tipado',
          'Aplicar useDebounceFn(300ms) ao termo digitado',
          'Focar o input com atalho "/" usando useEventListener',
          'Copiar URL filtrada com useClipboard checando isSupported',
        ],
        starterCode: `<script setup lang="ts">
import { ref } from 'vue'
import { useClipboard, useDebounceFn, useEventListener, useLocalStorage } from '@vueuse/core'

const categoria = useLocalStorage<'todas' | 'rotas' | 'estado'>('busca-categoria', 'todas')
const termo = ref('')
const termoAplicado = ref('')
const { copy, copied, isSupported } = useClipboard()

// Configure useDebounceFn e useEventListener
</script>`,
        hints: [
          'Use useDebounceFn(() => { termoAplicado.value = termo.value }, 300) e chame no @input.',
          'No useEventListener(window, "keydown", ...), ignore se o foco já estiver em input/textarea.',
        ],
        solution: `<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { useClipboard, useDebounceFn, useEventListener, useLocalStorage } from '@vueuse/core'

const itens = [
  { id: 1, nome: 'Vue Router', categoria: 'rotas' as const },
  { id: 2, nome: 'Navigation Guards', categoria: 'rotas' as const },
  { id: 3, nome: 'Pinia Setup Store', categoria: 'estado' as const },
]

const inputRef = useTemplateRef<HTMLInputElement>('busca')
const categoria = useLocalStorage<'todas' | 'rotas' | 'estado'>('busca-categoria', 'todas')
const termo = ref('')
const termoAplicado = ref('')

const aplicarBusca = useDebounceFn((valor: string) => {
  termoAplicado.value = valor.trim().toLowerCase()
}, 300)

useEventListener(window, 'keydown', (event) => {
  const target = event.target as HTMLElement | null
  if (event.key === '/' && target?.tagName !== 'INPUT' && target?.tagName !== 'TEXTAREA') {
    event.preventDefault()
    inputRef.value?.focus()
  }
})

const filtrados = computed(() =>
  itens.filter((item) => {
    const okCategoria = categoria.value === 'todas' || item.categoria === categoria.value
    const okTexto = !termoAplicado.value || item.nome.toLowerCase().includes(termoAplicado.value)
    return okCategoria && okTexto
  })
)

const { copy, copied, isSupported } = useClipboard({ copiedDuring: 2000 })
</script>

<template>
  <section>
    <input
      ref="busca"
      v-model="termo"
      placeholder="Buscar (atalho /)"
      @input="aplicarBusca(termo)"
    />
    <select v-model="categoria">
      <option value="todas">Todas</option>
      <option value="rotas">Rotas</option>
      <option value="estado">Estado</option>
    </select>
    <button v-if="isSupported" type="button" @click="copy(termoAplicado)">
      {{ copied ? 'Copiado' : 'Copiar termo' }}
    </button>
    <ul>
      <li v-for="item in filtrados" :key="item.id">{{ item.nome }}</li>
    </ul>
  </section>
</template>`,
      },
    },
    {
      id: 'plugins-diretivas-erros',
      title: 'Plugins, diretivas e erros',
      description:
        'Diretivas customizadas, plugins com app.use, errorHandler, onErrorCaptured e app.provide',
      content: [
        {
          id: 'plg-dir',
          type: 'text',
          content: `<h2>Diretivas customizadas e plugins</h2>
<p>Quando você precisa reutilizar manipulação direta de DOM (foco, clique fora, interseção), crie uma diretiva com <code>ObjectDirective</code>. Os hooks principais são <code>created</code>, <code>mounted</code>, <code>updated</code> e <code>beforeUnmount</code>.</p>`,
        },
        {
          id: 'plg-dir-code',
          type: 'code',
          language: 'ts',
          content: `import type { ObjectDirective } from 'vue'

export const vFocus: ObjectDirective<HTMLElement, boolean | undefined> = {
  mounted(el, binding) {
    if (binding.value !== false) {
      el.focus()
    }
  },
}

export const vClickOutside: ObjectDirective<HTMLElement, () => void> = {
  mounted(el, binding) {
    const handler = (event: MouseEvent) => {
      if (!el.contains(event.target as Node)) {
        binding.value()
      }
    }
    ;(el as HTMLElement & { __outside?: (e: MouseEvent) => void }).__outside = handler
    document.addEventListener('click', handler)
  },
  beforeUnmount(el) {
    const ref = (el as HTMLElement & { __outside?: (e: MouseEvent) => void }).__outside
    if (ref) document.removeEventListener('click', ref)
  },
}`,
        },
        {
          id: 'plg-plugin-code',
          type: 'code',
          language: 'ts',
          content: `import type { App, InjectionKey, Plugin } from 'vue'

export interface ToastApi {
  mostrar: (mensagem: string) => void
}

export const toastKey: InjectionKey<ToastApi> = Symbol('toast')

export const toastPlugin: Plugin<[{ prefixo?: string }?]> = {
  install(app: App, opcoes = {}) {
    const prefixo = opcoes.prefixo ?? ''
    app.provide(toastKey, {
      mostrar(mensagem: string) {
        console.log(\`\${prefixo}\${mensagem}\`)
      },
    })
  },
}

// main.ts: app.use(toastPlugin, { prefixo: '[App] ' })`,
        },
        {
          id: 'plg-errors',
          type: 'code',
          language: 'ts',
          content: `// Global (main.ts): captura erros não tratados em renderização, watchers e hooks
app.config.errorHandler = (err, instance, info) => {
  console.error('Erro Vue:', info, err, instance)
}

// Local (componente fronteira): retorna false para impedir propagação global
import { onErrorCaptured, ref } from 'vue'

const erro = ref<string | null>(null)
onErrorCaptured((err) => {
  erro.value = err instanceof Error ? err.message : 'Falha ao renderizar seção'
  return false
})`,
        },
        {
          id: 'plg-warning',
          type: 'warning',
          content: `<strong>Evite globalProperties como padrão:</strong> propriedades penduradas em <code>app.config.globalProperties</code> perdem rastreabilidade de origem, exigem module augmentation em TypeScript e não funcionam de forma idiomática com <code>&lt;script setup&gt;</code>. Prefira <code>app.provide</code> com <code>InjectionKey</code> (veja a seção Slots, template refs e provide/inject).`,
        },
      ],
      exercises: [
        {
          id: 'ex-plg-1',
          title: 'Registro de plugin via app.use',
          description:
            'Escreva registrarPlugin(app, plugin, opcoes) chamando plugin.install(app, opcoes) e evitando instalar o mesmo plugin duas vezes.',
          initialCode: `function registrarPlugin(app, plugin, opcoes) {
  // Guarde plugins instalados em app.instalados (array)
}

const app = { instalados: [], servicos: {} }
const p = { install(target, opts) { target.servicos.nome = opts.nome } }
registrarPlugin(app, p, { nome: 'toast' })
registrarPlugin(app, p, { nome: 'outro' })
console.log(app.servicos.nome, app.instalados.length)`,
          solution: `function registrarPlugin(app, plugin, opcoes) {
  if (app.instalados.includes(plugin)) return app
  app.instalados.push(plugin)
  plugin.install(app, opcoes)
  return app
}

const app = { instalados: [], servicos: {} }
const p = { install(target, opts) { target.servicos.nome = opts.nome } }
registrarPlugin(app, p, { nome: 'toast' })
registrarPlugin(app, p, { nome: 'outro' })
console.log(app.servicos.nome, app.instalados.length)`,
          hints: ['Verifique app.instalados.includes(plugin) antes de instalar.'],
          validation: {
            type: 'output',
            expected: 'toast 1',
          },
        },
        {
          id: 'ex-plg-2',
          title: 'Cadeia de onErrorCaptured',
          description:
            'Implemente propagarErro(handlers, erro) executando cada handler na ordem até algum retornar false (para propagação). Retorne true se o erro chegou ao handler global.',
          initialCode: `function propagarErro(handlers, erro) {
  // Se algum handler retornar false, pare e retorne false
}

const chegouGlobal = propagarErro([() => true, () => false, () => true], new Error('x'))
console.log('global:', chegouGlobal)`,
          solution: `function propagarErro(handlers, erro) {
  for (const fn of handlers) {
    if (fn(erro) === false) return false
  }
  return true
}

const chegouGlobal = propagarErro([() => true, () => false, () => true], new Error('x'))
console.log('global:', chegouGlobal)`,
          hints: ['No loop, cheque explicitamente if (fn(erro) === false) return false.'],
          validation: {
            type: 'output',
            expected: 'global: false',
          },
        },
        {
          id: 'ex-plg-3',
          title: 'Binding de diretiva com modifiers',
          description:
            'Complete deveFocar(binding) retornando false quando binding.value === false; caso contrário true.',
          initialCode: `function deveFocar(binding) {
  // Trate binding.value === false
}

console.log(deveFocar({ value: undefined }), deveFocar({ value: false }))`,
          solution: `function deveFocar(binding) {
  return binding.value !== false
}

console.log(deveFocar({ value: undefined }), deveFocar({ value: false }))`,
          hints: ['Use comparação estrita binding.value !== false.'],
          validation: {
            type: 'output',
            expected: 'true false',
          },
        },
      ],
      project: {
        id: 'diretiva-plugin-erros',
        title: 'Diretiva v-focus, Plugin de Toast e Fronteira de Erro',
        description:
          'Infraestrutura enxuta de app com diretiva customizada, plugin via app.provide e onErrorCaptured',
        objectives: [
          'Diretiva v-focus aceitando booleano opcional (v-focus="false")',
          'Plugin toastPlugin expondo API via app.provide(toastKey, api)',
          'Componente ErrorBoundary usando onErrorCaptured e botão de tentar novamente',
          'Fallback global em app.config.errorHandler no main.ts',
        ],
        starterCode: `// ErrorBoundary.vue
<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'

const erro = ref<string | null>(null)
// Registre onErrorCaptured e retorne false
</script>`,
        hints: [
          'Retorne false em onErrorCaptured para evitar que o erro chegue ao errorHandler global.',
          'Em main.ts, registre app.directive("focus", vFocus) e app.use(toastPlugin).',
        ],
        solution: `<!-- ErrorBoundary.vue -->
<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'

const erro = ref<string | null>(null)

onErrorCaptured((err) => {
  erro.value = err instanceof Error ? err.message : 'Erro inesperado'
  return false
})

function resetar() {
  erro.value = null
}
</script>

<template>
  <div v-if="erro" role="alert">
    <p>{{ erro }}</p>
    <button type="button" @click="resetar">Tentar novamente</button>
  </div>
  <slot v-else />
</template>`,
      },
    },
    {
      id: 'dados-api-autenticacao',
      title: 'Dados, API e autenticação',
      description:
        'Fetch com estados, AbortController, race condition, cache em memória, guard com Pinia e quando usar TanStack Query',
      content: [
        {
          id: 'api-states',
          type: 'text',
          content: `<h2>Estados explícitos, cancelamento e race condition</h2>
<p>Toda leitura assíncrona tem pelo menos três estados visíveis: <code>loading</code>, <code>error</code> e <code>data</code>. Ao trocar um parâmetro rápido (ex.: filtro ou rota <code>/usuarios/:id</code>), uma resposta antiga pode chegar depois da nova e sobrescrever a tela. Resolva com <code>AbortController</code> e um contador de requisição (request id).</p>`,
        },
        {
          id: 'api-composable',
          type: 'code',
          language: 'ts',
          content: `import { ref, type Ref } from 'vue'

const cache = new Map<string, { expiraEm: number; dados: unknown }>()

export function useFetchDados<T>(ttlMs = 30_000) {
  const dados = ref<T | null>(null) as Ref<T | null>
  const carregando = ref(false)
  const erro = ref<string | null>(null)

  let controller: AbortController | null = null
  let reqAtual = 0

  async function buscar(url: string, ignorarCache = false) {
    const agora = Date.now()
    const hit = cache.get(url)
    if (!ignorarCache && hit && hit.expiraEm > agora) {
      dados.value = hit.dados as T
      erro.value = null
      return
    }

    controller?.abort()
    controller = new AbortController()
    const id = ++reqAtual

    carregando.value = true
    erro.value = null

    try {
      const resp = await fetch(url, { signal: controller.signal })
      if (!resp.ok) throw new Error(\`Erro HTTP \${resp.status}\`)
      const json = (await resp.json()) as T
      if (id !== reqAtual) return
      cache.set(url, { dados: json, expiraEm: Date.now() + ttlMs })
      dados.value = json
    } catch (e: unknown) {
      if (e instanceof Error && e.name === 'AbortError') return
      if (id === reqAtual) {
        erro.value = e instanceof Error ? e.message : 'Falha ao carregar dados'
      }
    } finally {
      if (id === reqAtual) carregando.value = false
    }
  }

  return { dados, carregando, erro, buscar }
}`,
        },
        {
          id: 'api-auth-guard',
          type: 'code',
          language: 'ts',
          content: `// authGuard.ts (complementa as seções de Vue Router Guards e Pinia)
import type { Router } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

export function registrarAuthGuard(router: Router) {
  router.beforeEach((to) => {
    const auth = useAuthStore()
    if (to.meta.requiresAuth && !auth.token) {
      return { name: 'Login', query: { redirect: to.fullPath } }
    }
    return true
  })
}`,
        },
        {
          id: 'api-tanstack',
          type: 'tip',
          content: `<strong>Quando adotar TanStack Query (@tanstack/vue-query):</strong> um composable próprio resolve bem telas simples. Quando o app passar a precisar de invalidação após mutações, deduplicação de requests simultâneos, retry com backoff e refetch ao focar a aba, uma biblioteca dedicada evita reescrever esses edge cases.`,
        },
        {
          id: 'api-warning',
          type: 'warning',
          content: `<strong>Guard de rota não substitui autorização no servidor:</strong> esconder rotas no cliente só melhora a navegação. O backend precisa validar o token e as permissões em todo endpoint.`,
        },
      ],
      exercises: [
        {
          id: 'ex-api-1',
          title: 'Prevenir race condition com requestId',
          description:
            'Escreva deveAplicarResposta(idResposta, idMaisRecente) retornando true apenas quando a resposta pertencer à última requisição iniciada.',
          initialCode: `function deveAplicarResposta(idResposta, idMaisRecente) {
  // Retorne boolean
}

console.log(deveAplicarResposta(1, 2), deveAplicarResposta(2, 2))`,
          solution: `function deveAplicarResposta(idResposta, idMaisRecente) {
  return idResposta === idMaisRecente
}

console.log(deveAplicarResposta(1, 2), deveAplicarResposta(2, 2))`,
          hints: ['Compare idResposta === idMaisRecente.'],
          validation: {
            type: 'output',
            expected: 'false true',
          },
        },
        {
          id: 'ex-api-2',
          title: 'Leitura de cache com TTL',
          description:
            'Complete lerCache(entrada, agora) retornando entrada.dados se entrada existir e agora < entrada.expiraEm; caso contrário null.',
          initialCode: `function lerCache(entrada, agora) {
  // Verifique existência e validade do TTL
}

console.log(lerCache({ dados: 'ok', expiraEm: 100 }, 50), lerCache({ dados: 'velho', expiraEm: 100 }, 150))`,
          solution: `function lerCache(entrada, agora) {
  if (!entrada || agora >= entrada.expiraEm) return null
  return entrada.dados
}

console.log(lerCache({ dados: 'ok', expiraEm: 100 }, 50), lerCache({ dados: 'velho', expiraEm: 100 }, 150))`,
          hints: ['Retorne null se !entrada ou agora >= entrada.expiraEm.'],
          validation: {
            type: 'output',
            expected: 'ok null',
          },
        },
        {
          id: 'ex-api-3',
          title: 'Decisão de guard de autenticação',
          description:
            'Implemente decidirRota(requiresAuth, temToken) retornando "permitir" ou "login".',
          initialCode: `function decidirRota(requiresAuth, temToken) {
  // Bloqueie apenas quando requiresAuth for true e temToken for false
}

console.log(decidirRota(true, false), decidirRota(true, true), decidirRota(false, false))`,
          solution: `function decidirRota(requiresAuth, temToken) {
  return requiresAuth && !temToken ? 'login' : 'permitir'
}

console.log(decidirRota(true, false), decidirRota(true, true), decidirRota(false, false))`,
          hints: ['Use requiresAuth && !temToken ? "login" : "permitir".'],
          validation: {
            type: 'output',
            expected: 'login permitir permitir',
          },
        },
      ],
      project: {
        id: 'tela-protegida-fetch-retry',
        title: 'Tela Protegida com Fetch, Cancelamento e Retry',
        description:
          'Rota protegida por guard com carregamento assíncrono, AbortController e retry manual',
        objectives: [
          'Proteger a rota com meta.requiresAuth e store Pinia de autenticação',
          'Exibir estados loading, erro (com botão Tentar novamente) e lista de dados',
          'Cancelar requisição anterior via AbortController ao trocar parâmetro ou desmontar',
          'Armazenar resposta válida em Map com TTL de 30s',
        ],
        starterCode: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useFetchDados } from '@/composables/useFetchDados'

const url = ref('/api/itens?page=1')
const { dados, carregando, erro, buscar } = useFetchDados<string[]>()

onMounted(() => buscar(url.value))
</script>`,
        hints: [
          'No botão Tentar novamente, chame buscar(url.value, true) para ignorar o cache.',
          'Em onUnmounted, aborte o AbortController ativo se ainda houver request pendente.',
        ],
        solution: `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useFetchDados } from '@/composables/useFetchDados'

const pagina = ref(1)
const { dados, carregando, erro, buscar } = useFetchDados<string[]>(30_000)

function carregar(ignorarCache = false) {
  buscar(\`/api/itens?page=\${pagina.value}\`, ignorarCache)
}

onMounted(() => carregar())
</script>

<template>
  <section>
    <p v-if="carregando">Carregando...</p>

    <div v-else-if="erro" role="alert">
      <p>{{ erro }}</p>
      <button type="button" @click="carregar(true)">Tentar novamente</button>
    </div>

    <ul v-else-if="dados">
      <li v-for="item in dados" :key="item">{{ item }}</li>
    </ul>
  </section>
</template>`,
      },
    },
    {
      id: 'performance-build-deploy',
      title: 'Performance, build e deploy',
      description:
        'v-once, v-memo, virtualização, code splitting, variáveis VITE_, build, SPA fallback e leitura do bundle',
      content: [
        {
          id: 'perf-directives',
          type: 'text',
          content: `<h2>v-once, v-memo e listas longas</h2>
<p>Não otimize antes de medir. Quando um profiling apontar custo real de re-renderização, duas diretivas ajudam:</p>
<ul>
  <li><code>v-once</code>: renderiza o bloco uma vez e ignora atualizações futuras (útil para cabeçalhos estáticos pesados).</li>
  <li><code>v-memo="[item.id, selecionados.includes(item.id)]"</code>: só re-renderiza a subárvore se alguma dependência do array mudar.</li>
  <li><strong>Listas longas (milhares de linhas):</strong> aplique virtualização — renderize apenas a janela visível mais um pequeno <em>overscan</em> acima e abaixo, ajustando o espaçamento com padding ou <code>transform</code>.</li>
</ul>`,
        },
        {
          id: 'perf-code-splitting',
          type: 'code',
          language: 'ts',
          content: `// Code splitting por rota (complementa a seção Lazy Loading)
const routes = [
  {
    path: '/modulo/:moduleId',
    component: () => import('@/views/ModuleView.vue'),
  },
]

// Variáveis de ambiente no Vite: somente prefixo VITE_ vai para o bundle
const apiUrl = import.meta.env.VITE_API_URL`,
        },
        {
          id: 'perf-warning',
          type: 'warning',
          content: `<strong>Nunca coloque segredos em VITE_*:</strong> tudo que começa com <code>VITE_</code> é injetado em texto puro no JavaScript entregue ao navegador. Chaves privadas ficam no servidor ou em Worker secrets.`,
        },
        {
          id: 'perf-build-deploy',
          type: 'text',
          content: `<h2>Build de produção, SPA fallback e leitura do bundle</h2>
<p>O build roda <code>vue-tsc -b &amp;&amp; vite build</code>: primeiro valida os tipos e depois gera os chunks com hash em <code>dist/assets/</code>. Para leitura real, olhe sempre o tamanho <strong>gzip</strong> (o que realmente trafega na rede) e separe o vendor (cache longo) do código da aplicação.</p>
<p>Em rotas com History Mode (<code>/pre-requisitos</code>, <code>/modulo/vue-basics/...</code>), o servidor precisa devolver <code>index.html</code> em vez de 404. No Cloudflare Workers isso é configurado em <code>wrangler.jsonc</code> com <code>"not_found_handling": "single-page-application"</code>.</p>`,
        },
        {
          id: 'perf-bundle-example',
          type: 'example',
          language: 'ts',
          content: `// Números reais do build atual de Vue na Prática (antes desta última seção):
// vue-vendor: 103.81 kB bruto | 40.47 kB gzip (cacheado entre deploys)
// index:      140.59 kB bruto | 41.53 kB gzip (app + conteúdo das lições)
// highlight:   20.92 kB bruto |  8.44 kB gzip (syntax highlight)
// rotas lazy:   1.76 kB a 18.73 kB bruto (carregadas sob demanda)`,
        },
        {
          id: 'perf-tip',
          type: 'tip',
          content: `<strong>Oportunidade concreta neste próprio projeto:</strong> o chunk <code>index</code> concentra o conteúdo das lições junto com a inicialização. Carregar cada módulo de conteúdo por dynamic import reduziria ainda mais o JS inicial quando a grade crescer.`,
        },
      ],
      exercises: [
        {
          id: 'ex-perf-1',
          title: 'Janela de lista virtualizada',
          description:
            'Escreva calcularJanela(inicio, visiveis, overscan, total) retornando { de, ate } sem sair dos limites [0, total].',
          initialCode: `function calcularJanela(inicio, visiveis, overscan, total) {
  // Retorne { de, ate }
}

console.log(JSON.stringify(calcularJanela(10, 20, 5, 100)))`,
          solution: `function calcularJanela(inicio, visiveis, overscan, total) {
  const de = Math.max(0, inicio - overscan)
  const ate = Math.min(total, inicio + visiveis + overscan)
  return { de, ate }
}

console.log(JSON.stringify(calcularJanela(10, 20, 5, 100)))`,
          hints: ['Use Math.max(0, ...) para de e Math.min(total, ...) para ate.'],
          validation: {
            type: 'output',
            expected: '{"de":5,"ate":35}',
          },
        },
        {
          id: 'ex-perf-2',
          title: 'Filtrar variáveis públicas VITE_',
          description:
            'Complete filtrarEnvPublico(env) retornando apenas as chaves que começam com "VITE_".',
          initialCode: `function filtrarEnvPublico(env) {
  // Retorne array de chaves que começam com 'VITE_'
}

console.log(filtrarEnvPublico({ VITE_API: 'x', DB_SECRET: 'y', VITE_MODE: 'prod' }).join(','))`,
          solution: `function filtrarEnvPublico(env) {
  return Object.keys(env).filter((k) => k.startsWith('VITE_'))
}

console.log(filtrarEnvPublico({ VITE_API: 'x', DB_SECRET: 'y', VITE_MODE: 'prod' }).join(','))`,
          hints: ['Use Object.keys(env).filter((k) => k.startsWith("VITE_")).'],
          validation: {
            type: 'output',
            expected: 'VITE_API,VITE_MODE',
          },
        },
        {
          id: 'ex-perf-3',
          title: 'Identificar maior chunk do bundle',
          description:
            'Implemente maiorChunk(chunks) recebendo [{ nome, gzip }] e retornando o nome do chunk com maior valor gzip.',
          initialCode: `function maiorChunk(chunks) {
  // Retorne o nome do maior chunk por gzip
}

console.log(maiorChunk([{ nome: 'vue-vendor', gzip: 40.47 }, { nome: 'index', gzip: 41.53 }, { nome: 'highlight', gzip: 8.44 }]))`,
          solution: `function maiorChunk(chunks) {
  return chunks.reduce((maior, atual) => (atual.gzip > maior.gzip ? atual : maior)).nome
}

console.log(maiorChunk([{ nome: 'vue-vendor', gzip: 40.47 }, { nome: 'index', gzip: 41.53 }, { nome: 'highlight', gzip: 8.44 }]))`,
          hints: ['Use reduce() comparando atual.gzip > maior.gzip e acesse .nome.'],
          validation: {
            type: 'output',
            expected: 'index',
          },
        },
      ],
      project: {
        id: 'checklist-performance-vue-na-pratica',
        title: 'Checklist de Performance do Vue na Prática',
        description:
          'Auditoria prática aplicada ao próprio build de Vue na Prática (vue-na-pratica / vue.mouro.dev)',
        objectives: [
          'Confirmar code splitting por rota no router (Home, Module, Section, Quiz, Project, Practice, Achievements)',
          'Conferir tamanhos reais: vue-vendor ~40.5 kB gzip, index ~41.5 kB gzip, highlight ~8.4 kB gzip',
          'Validar ausência de segredos em variáveis VITE_* e build limpo com vue-tsc -b && vite build',
          'Testar SPA fallback em rotas profundas no Worker vue-na-pratica (wrangler.jsonc)',
        ],
        starterCode: `// Checklist aplicado ao Vue na Prática
export const checklist = [
  { item: 'Rotas carregadas com dynamic import()', ok: true },
  { item: 'SPA fallback single-page-application ativo no wrangler.jsonc', ok: true },
  { item: 'Sem segredos em VITE_*', ok: true },
  { item: 'Conteúdo das lições separado em chunks por módulo', ok: false },
]`,
        hints: [
          'Rode npm run build para comparar o tamanho gzip antes e depois de qualquer otimização.',
          'Observe se bibliotecas pesadas (ex.: highlight.js) estão carregando apenas as linguagens usadas.',
        ],
        solution: `// Resultado da auditoria em Vue na Prática:
// 1. Type-check e build: vue-tsc -b && vite build passam sem erros.
// 2. Vendor separado: vue-vendor (103.81 kB bruto / 40.47 kB gzip).
// 3. highlight.js usa import core + apenas javascript, typescript e xml (20.92 kB bruto / 8.44 kB gzip).
// 4. Rotas em lazy loading (1.76 kB a 18.73 kB bruto).
// 5. SPA fallback configurado no Worker vue-na-pratica (not_found_handling: "single-page-application").
// 6. Próxima melhoria possível: lazy-load do conteúdo de cada módulo fora do chunk index.`,
      },
    },
    {
      id: 'projeto-final',
      title: 'Projeto Final Integrado',
      description: 'Combine tudo que aprendeu',
      content: [
        {
          id: '9-intro',
          type: 'text',
          content: `<h2>Dashboard Completo</h2><p>Vamos construir um dashboard que integra tudo:</p>`,
        },
        {
          id: '9-estrutura',
          type: 'code',
          content: `// Estrutura do Projeto
src/
├── components/
│   ├── layout/
│   ├── charts/
│   └── common/
├── views/
│   ├── Dashboard.vue
│   ├── Usuarios.vue
│   └── Configuracoes.vue
├── stores/
│   ├── authStore.ts
│   └── dataStore.ts
├── composables/
│   ├── useFetch.ts
│   └── useLocalStorage.ts
├── router/
└── types/`,
        },
      ],
      exercises: [
        {
          id: 'ex-final-1',
          title: 'Planejar Estrutura',
          description: 'Liste componentes necessários',
          initialCode: `// Componentes do projeto`,
          solution: `// Sidebar, Header, Cards, Charts, UserTable, Modal`,
          hints: ['Pense em reutilizáveis'],
          validation: { type: 'output', expected: 'component' },
        },
        {
          id: 'ex-final-2',
          title: 'Rotas',
          description: 'Configure rotas do dashboard',
          initialCode: `const routes = []`,
          solution: `const routes = [{ path: '/dashboard', component: Dashboard, children: [{ path: 'users', component: Users }] }]`,
          hints: ['Rotas aninhadas para dashboard'],
          validation: { type: 'output', expected: 'children' },
        },
        {
          id: 'ex-final-3',
          title: 'Store Principal',
          description: 'Crie store de dados',
          initialCode: `export const useDataStore = defineStore('data', () => {})`,
          solution: `export const useDataStore = defineStore('data', () => { const items = ref([]); async function load() { items.value = await fetchAPI() }; return { items, load } })`,
          hints: ['Async action para fetch'],
          validation: { type: 'output', expected: 'async' },
        },
      ],
      project: {
        id: 'dashboard-completo',
        title: 'Dashboard Completo',
        description: 'Aplicação full com Vue 3 + TS',
        objectives: [
          'Layout com sidebar',
          'Múltiplas páginas com router',
          'Estado global com Pinia',
          'Composables customizados',
        ],
        starterCode: `// Dashboard Vue 3 + TypeScript + Router + Pinia`,
        hints: ['Comece pelo layout e rotas'],
        solution: `// Projeto completo integrado`,
      },
    },
  ],
  quiz: {
    id: 'quiz-ecosystem',
    title: 'Quiz: Ecossistema Vue',
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: 'Qual hook usamos para acessar parâmetros de rota?',
        options: ['useParams()', 'useRoute()', 'this.$route', 'getRoute()'],
        correctAnswer: 1,
        explanation:
          'useRoute() do vue-router retorna o objeto da rota atual com params, query, etc.',
      },
      {
        id: 'q2',
        question: 'Para criar uma store Pinia usamos:',
        options: ['createStore()', 'defineStore()', 'useStore()', 'newStore()'],
        correctAnswer: 1,
        explanation: 'defineStore() é a função do Pinia para criar stores.',
      },
      {
        id: 'q3',
        question: 'Lazy loading de rotas usa:',
        options: ['require()', 'import()', 'loadRoute()', 'asyncComponent()'],
        correctAnswer: 1,
        explanation: 'import() dinâmico carrega componentes sob demanda.',
      },
      {
        id: 'q4',
        question: 'Navigation guards globais são registrados com:',
        options: ['router.guard()', 'router.beforeEach()', 'router.navigate()', 'router.protect()'],
        correctAnswer: 1,
        explanation: 'router.beforeEach() intercepta todas as navegações.',
      },
      {
        id: 'q5',
        question: 'Para prevenir navegação em guard retornamos:',
        options: ['null', 'undefined', 'false', 'stop'],
        correctAnswer: 2,
        explanation: 'Retornar false cancela a navegação.',
      },
      {
        id: 'q6',
        question: 'Actions assíncronas em Pinia usam:',
        options: ['callback', 'promise', 'async/await', 'observable'],
        correctAnswer: 2,
        explanation: 'async/await é a sintaxe moderna para operações assíncronas.',
      },
      {
        id: 'q7',
        question: 'Composables sempre começam com:',
        options: ['get', 'use', 'with', 'make'],
        correctAnswer: 1,
        explanation: 'Convenção: composables começam com "use".',
      },
      {
        id: 'q8',
        question: 'Para compartilhar estado entre stores:',
        options: ['useStore() dentro de outra', 'extend store', 'mixins', 'global state'],
        correctAnswer: 0,
        explanation: 'Você pode chamar useOtherStore() dentro de uma store.',
      },
      {
        id: 'q9',
        question: 'Router-link renderiza:',
        options: ['<div>', '<button>', '<a>', '<span>'],
        correctAnswer: 2,
        explanation: 'router-link renderiza um elemento <a> com navegação SPA.',
      },
      {
        id: 'q10',
        question: 'Para rotas aninhadas usamos:',
        options: ['nested: []', 'children: []', 'routes: []', 'subroutes: []'],
        correctAnswer: 1,
        explanation: 'children é o array de rotas aninhadas.',
      },
      {
        id: 'q11',
        question: 'Meta de rota é acessada via:',
        options: ['route.meta', 'route.data', 'route.info', 'route.custom'],
        correctAnswer: 0,
        explanation: 'route.meta contém metadados customizados da rota.',
      },
      {
        id: 'q12',
        question: 'Debounce é útil para:',
        options: ['validação imediata', 'delay de execução', 'cache de dados', 'routing'],
        correctAnswer: 1,
        explanation: 'Debounce atrasa execução até parar de receber inputs.',
      },
      {
        id: 'q13',
        question: 'Por que usamos await antes de wrapper.get("button").trigger("click") no Vue Test Utils?',
        options: [
          'Para instalar o plugin Vitest',
          'Porque o Vue atualiza o DOM de forma assíncrona após eventos',
          'Para limpar o localStorage',
          'Porque mount() retorna uma Promise',
        ],
        correctAnswer: 1,
        explanation:
          'trigger() e setValue() retornam Promises que resolvem após o próximo flush de renderização.',
      },
      {
        id: 'q14',
        question: 'Qual asserção segue o foco em comportamento público?',
        options: [
          'Checar o nome de um ref privado dentro do setup',
          'Verificar que uma classe CSS interna não mudou',
          'Confirmar que o erro visível e aria-describedby aparecem após envio inválido',
          'Contar quantas linhas tem o template',
        ],
        correctAnswer: 2,
        explanation:
          'Testes de comportamento validam o que o usuário e tecnologias assistivas percebem, não detalhes internos.',
      },
      {
        id: 'q15',
        question: 'Qual vantagem prática de useEventListener do VueUse sobre window.addEventListener direto?',
        options: [
          'Executa o evento em Web Worker',
          'Remove automaticamente o listener quando o escopo/componente é desmontado',
          'Converte eventos de teclado em requisições HTTP',
          'Impede qualquer propagação de evento',
        ],
        correctAnswer: 1,
        explanation:
          'useEventListener registra o cleanup automaticamente no onScopeDispose/onUnmounted, evitando vazamento de memória.',
      },
      {
        id: 'q16',
        question: 'Qual composable do VueUse é mais adequado para evitar uma chamada de API por tecla digitada?',
        options: ['useMediaQuery', 'useClipboard', 'useDebounceFn', 'useLocalStorage'],
        correctAnswer: 2,
        explanation:
          'useDebounceFn atrasa a execução da função até o usuário pausar a digitação pelo intervalo configurado.',
      },
      {
        id: 'q17',
        question: 'O que acontece quando um hook onErrorCaptured retorna false?',
        options: [
          'Relança o erro imediatamente',
          'Impede que o erro continue propagando para ancestrais e para app.config.errorHandler',
          'Desmonta toda a aplicação',
          'Ignora a função install() do plugin',
        ],
        correctAnswer: 1,
        explanation:
          'Retornar false sinaliza que o erro foi tratado localmente pela fronteira de erro.',
      },
      {
        id: 'q18',
        question: 'Qual a alternativa recomendada a app.config.globalProperties no Vue 3 com TypeScript?',
        options: [
          'Variáveis soltas em window',
          'app.provide() combinado com InjectionKey<T>',
          'Múltiplos event buses globais',
          'Attributes em index.html',
        ],
        correctAnswer: 1,
        explanation:
          'app.provide() + InjectionKey<T> mantém tipagem forte e rastreabilidade explícita com inject().',
      },
      {
        id: 'q19',
        question: 'Qual problema AbortController + contador de requisição resolvem em buscas assíncronas?',
        options: [
          'Erro de CSS scoped',
          'Race condition onde uma resposta antiga sobrescreve uma mais recente',
          'Tipagem de props',
          'Tamanho do bundle',
        ],
        correctAnswer: 1,
        explanation:
          'Cancelar a chamada anterior e checar o request id evita exibir dados desatualizados após troca rápida de parâmetros.',
      },
      {
        id: 'q20',
        question: 'Um navigation guard com token no frontend substitui a validação no backend?',
        options: [
          'Sim, porque o Vue Router bloqueia a URL',
          'Não, toda autorização real precisa ser validada pelo servidor',
          'Sim, se o token estiver no Pinia',
          'Depende do tema claro/escuro',
        ],
        correctAnswer: 1,
        explanation:
          'O guard apenas melhora a experiência de navegação; qualquer cliente pode chamar a API diretamente.',
      },
      {
        id: 'q21',
        question: 'O que acontece com uma variável de ambiente com prefixo VITE_ no build?',
        options: [
          'Fica protegida apenas no servidor',
          'É incluída no código JavaScript público enviado ao navegador',
          'É ignorada em produção',
          'É criptografada automaticamente pelo Vite',
        ],
        correctAnswer: 1,
        explanation:
          'Variáveis VITE_ são expostas em import.meta.env no cliente; nunca coloque chaves privadas nelas.',
      },
      {
        id: 'q22',
        question: 'Qual configuração evita erro 404 ao abrir /modulo/vue-basics diretamente em um Worker SPA na Cloudflare?',
        options: [
          'assets.not_found_handling: "single-page-application"',
          'v-once na raiz do App.vue',
          'defineOptions({ inheritAttrs: false })',
          'VITE_SPA=true',
        ],
        correctAnswer: 0,
        explanation:
          'Com single-page-application, caminhos desconhecidos servem index.html e o Vue Router resolve a rota no cliente.',
      },
    ],
  },
}
