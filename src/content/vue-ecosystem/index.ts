import type { Module } from '../../types'

export const vueEcosystemModule: Module = {
    id: 'vue-ecosystem',
    title: 'Ecossistema Vue',
    description: 'Explore as ferramentas que completam o Vue.js',
    icon: '🌐',
    sections: [
        {
            id: 'vue-router',
            title: 'Vue Router',
            description: 'Navegação em SPAs',
            content: [
                { id: '1-intro', type: 'text', content: `<h2>Vue Router</h2><p>Gerencia navegação entre páginas sem recarregar:</p>` },
                {
                    id: '1-config', type: 'code', content: `// router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('./views/Home.vue') },
  { path: '/sobre', component: () => import('./views/Sobre.vue') },
  { path: '/usuario/:id', component: () => import('./views/Usuario.vue') }
]

export default createRouter({
  history: createWebHistory(),
  routes
})` },
                {
                    id: '1-nav', type: 'example', content: `<!-- Navegação -->
<router-link to="/">Home</router-link>
<router-link to="/sobre">Sobre</router-link>

<!-- Área onde as páginas aparecem -->
<router-view />

<!-- Acessar parâmetros -->
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
console.log(route.params.id)
</script>` }
            ],
            exercises: [
                { id: 'ex-eco-1', title: 'Criar Rota', description: 'Configure uma rota para /contato', initialCode: `// Adicione rota para /contato`, solution: `{ path: '/contato', component: () => import('./Contato.vue') }`, hints: ['Use lazy loading com import()'], validation: { type: 'output', expected: 'path' } }
            ],
            project: { id: 'spa-multipaginas', title: 'SPA Multi-páginas', description: 'Site com múltiplas páginas', objectives: ['Configurar 3+ rotas', 'Navegação com router-link', 'Rota dinâmica'], starterCode: `// SPA`, hints: ['useRoute para params'], solution: `const router = createRouter({})` }
        },
        {
            id: 'pinia',
            title: 'Pinia (Estado Global)',
            description: 'Gerenciamento de estado para Vue',
            content: [
                { id: '2-intro', type: 'text', content: `<h2>Pinia</h2><p>Store centralizada para estado compartilhado:</p>` },
                {
                    id: '2-store', type: 'code', content: `// stores/contador.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useContadorStore = defineStore('contador', () => {
  const count = ref(0)
  const dobro = computed(() => count.value * 2)
  
  function incrementar() {
    count.value++
  }
  
  return { count, dobro, incrementar }
})` },
                {
                    id: '2-uso', type: 'example', content: `// Usando no componente
<script setup>
import { useContadorStore } from '@/stores/contador'

const store = useContadorStore()
</script>

<template>
  <p>Count: {{ store.count }}</p>
  <p>Dobro: {{ store.dobro }}</p>
  <button @click="store.incrementar">+1</button>
</template>` }
            ],
            exercises: [
                { id: 'ex-eco-2', title: 'Criar Store', description: 'Crie uma store para carrinho', initialCode: `// Store para carrinho de compras`, solution: `export const useCarrinhoStore = defineStore('carrinho', () => { const items = ref([]) })`, hints: ['defineStore com Composition API'], validation: { type: 'output', expected: 'defineStore' } }
            ],
            project: { id: 'carrinho-compras', title: 'Carrinho de Compras', description: 'E-commerce simples com Pinia', objectives: ['Store para produtos', 'Store para carrinho', 'Adicionar/remover itens'], starterCode: `// Carrinho`, hints: ['Duas stores: produtos e carrinho'], solution: `const items = ref([])` }
        },
        {
            id: 'projeto-final',
            title: 'Projeto Final Integrado',
            description: 'Combine tudo que aprendeu',
            content: [
                { id: '3-intro', type: 'text', content: `<h2>Dashboard Completo</h2><p>Vamos construir um dashboard que integra tudo:</p>` },
                {
                    id: '3-estrutura', type: 'code', content: `// Estrutura do Projeto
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
├── router/
└── types/` }
            ],
            exercises: [
                { id: 'ex-eco-3', title: 'Integrar Tudo', description: 'Planeje a estrutura do dashboard', initialCode: `// Liste os componentes necessários`, solution: `// Sidebar, Header, Cards, Charts, UserTable`, hints: ['Pense em componentes reutilizáveis'], validation: { type: 'output', expected: 'component' } }
            ],
            project: { id: 'dashboard-completo', title: 'Dashboard Completo', description: 'Aplicação full com Vue 3 + TS', objectives: ['Layout com sidebar', 'Múltiplas páginas', 'Estado global', 'Componentes reutilizáveis'], starterCode: `// Dashboard Vue 3 + TypeScript`, hints: ['Comece pelo layout'], solution: `// Projeto completo integrado` }
        }
    ],
    quiz: {
        id: 'quiz-ecosystem',
        title: 'Quiz: Ecossistema Vue',
        passingScore: 70,
        questions: [
            { id: 'q1', question: 'Qual hook usamos para acessar parâmetros de rota?', options: ['useParams()', 'useRoute()', 'this.$route', 'getRoute()'], correctAnswer: 1, explanation: 'useRoute() do vue-router retorna o objeto da rota atual com params, query, etc.' },
            { id: 'q2', question: 'Para criar uma store Pinia usamos:', options: ['createStore()', 'defineStore()', 'useStore()', 'newStore()'], correctAnswer: 1, explanation: 'defineStore() é a função do Pinia para criar stores.' }
        ]
    }
}
