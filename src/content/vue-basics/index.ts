import type { Module } from '../../types'

export const vueBasicsModule: Module = {
    id: 'vue-basics',
    title: 'Vue 3 Fundamentos',
    description: 'Aprenda o framework progressivo para construir interfaces',
    icon: '💚',
    sections: [
        {
            id: 'composition-api',
            title: 'Setup e Composition API',
            description: 'A nova forma de escrever componentes Vue',
            content: [
                { id: '1-intro', type: 'text', content: `<h2>Composition API</h2><p>A Composition API é a forma moderna de organizar código Vue 3:</p>` },
                {
                    id: '1-setup', type: 'code', content: `<script setup lang="ts">
import { ref } from 'vue'

// Estado reativo
const contador = ref(0)

// Funções
function incrementar() {
  contador.value++
}
</script>

<template>
  <button @click="incrementar">
    Clicou {{ contador }} vezes
  </button>
</template>` },
                { id: '1-ref', type: 'text', content: `<h3>ref vs reactive</h3>` },
                {
                    id: '1-ref-code', type: 'example', content: `// ref - para valores primitivos
const nome = ref("Ana")
nome.value = "Maria"

// reactive - para objetos
const usuario = reactive({
  nome: "João",
  idade: 25
})
usuario.idade = 26 // Sem .value!` }
            ],
            exercises: [
                { id: 'ex-vue-1', title: 'Criar Estado Reativo', description: 'Crie um contador reativo', initialCode: `// Crie uma ref "mensagem" com valor "Olá Vue!"`, solution: `const mensagem = ref("Olá Vue!")`, hints: ['Use ref() do vue'], validation: { type: 'output', expected: 'ref' } }
            ],
            project: { id: 'contador-reativo', title: 'Contador Reativo', description: 'Contador com incremento e decremento', objectives: ['Usar ref para o estado', 'Criar funções de manipulação'], starterCode: `// Contador`, hints: ['const count = ref(0)'], solution: `const count = ref(0)` }
        },
        {
            id: 'reatividade',
            title: 'Reatividade e Lifecycle',
            description: 'Entenda como Vue reage a mudanças',
            content: [
                { id: '2-computed', type: 'text', content: `<h2>Computed Properties</h2><p>Valores derivados que atualizam automaticamente:</p>` },
                {
                    id: '2-computed-code', type: 'code', content: `const preco = ref(100)
const quantidade = ref(2)

// Computed - recalcula automaticamente
const total = computed(() => preco.value * quantidade.value)

console.log(total.value) // 200` },
                { id: '2-watch', type: 'text', content: `<h3>Watchers</h3>` },
                {
                    id: '2-watch-code', type: 'example', content: `// Observar mudanças
watch(contador, (novoValor, valorAntigo) => {
  console.log(\`Mudou de \${valorAntigo} para \${novoValor}\`)
})

// Lifecycle hooks
onMounted(() => {
  console.log("Componente montado!")
})` }
            ],
            exercises: [
                {
                    id: 'ex-vue-2', title: 'Criar Computed', description: 'Crie um computed para preço com desconto', initialCode: `const preco = ref(100)
// Crie computed precoCom10PorcentoDesconto`, solution: `const desconto = computed(() => preco.value * 0.9)`, hints: ['Use computed()'], validation: { type: 'output', expected: 'computed' }
                }
            ],
            project: { id: 'timer', title: 'Cronômetro/Timer', description: 'Timer com start/stop/reset', objectives: ['setInterval com lifecycle', 'Computed para formatar tempo'], starterCode: `// Timer`, hints: ['onMounted, onUnmounted'], solution: `const segundos = ref(0)` }
        },
        {
            id: 'componentes',
            title: 'Componentes e Props',
            description: 'Construa interfaces modulares',
            content: [
                { id: '3-intro', type: 'text', content: `<h2>Componentes</h2><p>Componentes são blocos reutilizáveis de UI:</p>` },
                {
                    id: '3-props', type: 'code', content: `// MeuBotao.vue
<script setup lang="ts">
defineProps<{
  texto: string
  variante?: 'primary' | 'secondary'
}>()

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

<template>
  <button :class="variante" @click="emit('click')">
    {{ texto }}
  </button>
</template>` }
            ],
            exercises: [
                { id: 'ex-vue-3', title: 'Definir Props', description: 'Crie props para um Card', initialCode: `// defineProps para Card com titulo e descricao`, solution: `defineProps<{ titulo: string; descricao: string }>()`, hints: ['Use defineProps<{}>()'], validation: { type: 'output', expected: 'props' } }
            ],
            project: { id: 'card-system', title: 'Sistema de Cards', description: 'Componente Card reutilizável', objectives: ['Props tipadas', 'Slots para conteúdo'], starterCode: `// Card.vue`, hints: ['defineProps, slots'], solution: `defineProps<{ titulo: string }>()` }
        },
        {
            id: 'diretivas',
            title: 'Diretivas Vue',
            description: 'v-if, v-for, v-model e mais',
            content: [
                {
                    id: '4-diretivas', type: 'code', content: `<!-- v-if / v-else -->
<div v-if="logado">Bem-vindo!</div>
<div v-else>Faça login</div>

<!-- v-for -->
<ul>
  <li v-for="item in items" :key="item.id">
    {{ item.nome }}
  </li>
</ul>

<!-- v-model (two-way binding) -->
<input v-model="nome" />
<p>Olá, {{ nome }}!</p>` }
            ],
            exercises: [
                { id: 'ex-vue-4', title: 'Usar v-for', description: 'Renderize uma lista', initialCode: `// v-for para array de frutas`, solution: `<li v-for="fruta in frutas" :key="fruta">{{ fruta }}</li>`, hints: ['Sempre use :key'], validation: { type: 'output', expected: 'v-for' } }
            ],
            project: { id: 'filtro-lista', title: 'Filtro de Lista', description: 'Lista com busca em tempo real', objectives: ['v-for para lista', 'v-model para input', 'computed para filtrar'], starterCode: `// Filtro`, hints: ['Use filter() no computed'], solution: `const filtrados = computed(() => items.filter(i => i.includes(busca.value)))` }
        }
    ],
    quiz: {
        id: 'quiz-vue-basics',
        title: 'Quiz: Vue 3 Fundamentos',
        passingScore: 70,
        questions: [
            { id: 'q1', question: 'Para criar estado reativo em Vue 3, usamos:', options: ['data()', 'ref() ou reactive()', 'useState()', 'this.state'], correctAnswer: 1, explanation: 'No Vue 3 Composition API, usamos ref() para primitivos e reactive() para objetos.' },
            { id: 'q2', question: 'Qual diretiva usamos para iterar sobre arrays?', options: ['v-loop', 'v-for', 'v-each', 'v-iterate'], correctAnswer: 1, explanation: 'v-for é a diretiva para loops em templates Vue.' }
        ]
    }
}
